/**
 * Dashboard repository — aggregated queries for the owner home screen.
 */
import { query } from "../config/db.js";

function lastNMonths(count) {
  const months = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }
  return months;
}

export const dashboardRepository = {
  async getCounts(month) {
    const [totals] = await query(`
      SELECT
        COUNT(*) AS totalMembers,
        SUM(status = 'active') AS activeMembers,
        SUM(status = 'inactive') AS inactiveMembers
      FROM members
    `);

    const [paid] = await query(
      `SELECT COUNT(*) AS paidThisMonth
       FROM members m
       JOIN payments p ON p.member_id = m.id
         AND p.payment_month = :month
         AND p.status = 'paid'
       WHERE m.status = 'active'`,
      { month }
    );

    const [revenue] = await query(
      `SELECT COALESCE(SUM(amount), 0) AS monthRevenue
       FROM payments
       WHERE payment_month = :month AND status = 'paid'`,
      { month }
    );

    const yearPrefix = `${month.slice(0, 4)}-%`;
    const [year] = await query(
      `SELECT COALESCE(SUM(amount), 0) AS yearRevenue
       FROM payments
       WHERE status = 'paid' AND payment_month LIKE :yearPrefix`,
      { yearPrefix }
    );

    const totalMembers = Number(totals.totalMembers) || 0;
    const activeMembers = Number(totals.activeMembers) || 0;
    const paidThisMonth = Number(paid.paidThisMonth) || 0;

    return {
      totalMembers,
      activeMembers,
      inactiveMembers: Number(totals.inactiveMembers) || 0,
      paidThisMonth,
      unpaidThisMonth: Math.max(activeMembers - paidThisMonth, 0),
      monthRevenue: Number(revenue.monthRevenue) || 0,
      yearRevenue: Number(year.yearRevenue) || 0,
    };
  },

  recentMembers(month, limit = 5) {
    const take = Number(limit) || 5;
    return query(
      `SELECT m.id, m.full_name, m.phone, m.membership_type, m.monthly_fee, m.join_date, m.status,
              CASE
                WHEN p.id IS NOT NULL AND p.status = 'paid' THEN 'paid'
                ELSE 'unpaid'
              END AS fee_status
       FROM members m
       LEFT JOIN payments p
         ON p.member_id = m.id
        AND p.payment_month = :month
       ORDER BY m.created_at DESC
       LIMIT ${take}`,
      { month }
    );
  },

  duePayments(month, limit = 8) {
    const take = Number(limit) || 8;
    return query(
      `SELECT m.id, m.full_name, m.phone, m.membership_type, m.monthly_fee, m.join_date
       FROM members m
       WHERE m.status = 'active'
         AND NOT EXISTS (
           SELECT 1 FROM payments p
           WHERE p.member_id = m.id
             AND p.payment_month = :month
             AND p.status = 'paid'
         )
       ORDER BY m.join_date ASC
       LIMIT ${take}`,
      { month }
    );
  },

  /** Last 12 calendar months of new sign-ups, collected revenue, and paid counts. */
  async chartSeries() {
    const months = lastNMonths(12);
    const startMonth = months[0];

    const members = await query(
      `SELECT DATE_FORMAT(join_date, '%Y-%m') AS month, COUNT(*) AS count
       FROM members
       WHERE DATE_FORMAT(join_date, '%Y-%m') >= :startMonth
       GROUP BY month`,
      { startMonth }
    );

    const revenue = await query(
      `SELECT payment_month AS month,
              COALESCE(SUM(amount), 0) AS total,
              COUNT(*) AS paidCount
       FROM payments
       WHERE status = 'paid'
         AND payment_month >= :startMonth
       GROUP BY payment_month`,
      { startMonth }
    );

    const memberMap = Object.fromEntries(members.map((r) => [r.month, Number(r.count)]));
    const revenueMap = Object.fromEntries(revenue.map((r) => [r.month, Number(r.total)]));
    const paidMap = Object.fromEntries(revenue.map((r) => [r.month, Number(r.paidCount)]));

    return months.map((month) => ({
      month,
      newMembers: memberMap[month] || 0,
      revenue: revenueMap[month] || 0,
      paidCount: paidMap[month] || 0,
    }));
  },
};
