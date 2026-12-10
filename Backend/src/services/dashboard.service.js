/**
 * Dashboard service — shapes repository aggregates for the frontend widgets.
 */
import { dashboardRepository } from "../repositories/dashboard.repository.js";
import { currentMonth } from "./payment.service.js";

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function labelMonth(yyyyMm) {
  const monthIndex = Number(yyyyMm.slice(5, 7)) - 1;
  return MONTH_LABELS[monthIndex] || yyyyMm;
}

export const dashboardService = {
  async getOverview(month = currentMonth()) {
    const [stats, recentMembers, duePayments, charts] = await Promise.all([
      dashboardRepository.getCounts(month),
      dashboardRepository.recentMembers(month, 6),
      dashboardRepository.duePayments(month, 8),
      dashboardRepository.chartSeries(),
    ]);

    return {
      month,
      stats,
      recentMembers: recentMembers.map((m) => ({
        id: m.id,
        fullName: m.full_name,
        phone: m.phone,
        membershipType: m.membership_type,
        monthlyFee: Number(m.monthly_fee),
        joinDate: m.join_date,
        status: m.status,
        feeStatus: m.fee_status,
      })),
      duePayments: duePayments.map((m) => ({
        id: m.id,
        fullName: m.full_name,
        phone: m.phone,
        membershipType: m.membership_type,
        monthlyFee: Number(m.monthly_fee),
        joinDate: m.join_date,
        feeStatus: "unpaid",
      })),
      charts: charts.map((row) => ({
        month: row.month,
        label: labelMonth(row.month),
        newMembers: row.newMembers,
        revenue: row.revenue,
        paidCount: row.paidCount,
      })),
      monthlyRevenue: charts.map((row) => ({
        month: row.month,
        label: labelMonth(row.month),
        revenue: row.revenue,
        paidCount: row.paidCount,
      })),
    };
  },
};
