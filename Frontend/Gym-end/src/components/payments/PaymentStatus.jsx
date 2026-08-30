/** Paid / unpaid / pending pill for a fee record. */
import Badge from "../ui/Badge.jsx";
import { statusLabel, statusTone } from "../../utils/memberStatus.js";

export default function PaymentStatus({ status }) {
  return <Badge tone={statusTone(status)}>{statusLabel(status)}</Badge>;
}
