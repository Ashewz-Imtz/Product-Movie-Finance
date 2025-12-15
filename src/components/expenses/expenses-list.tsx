
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type Expense = {
  id: string;
  payType: string;
  title: string;
  vendor: string;
  campaign: string;
  amount: string;
  status: "Draft" | "Submitted" | "Approved";
  category: string;
  date: string;
};

const StatusBadge = ({ status }: { status: Expense["status"] }) => {
  const statusConfig = {
    Draft: {
      className: "bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300",
    },
    Submitted: {
      className: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
    },
    Approved: {
      className: "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300",
    },
  };

  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={`border-0 ${config.className}`}>
      {status}
    </Badge>
  );
};


export function ExpensesList({ expenses }: { expenses: Expense[] }) {
  if (!expenses || expenses.length === 0) {
    return <p>No expenses found.</p>;
  }

  return (
    <div className="space-y-4">
      {expenses.map((expense) => (
        <Card key={expense.id}>
          <CardContent className="p-4 grid grid-cols-1 md:grid-cols-5 items-start gap-4">
            <div className="col-span-1 md:col-span-3">
              <Badge variant="outline" className="text-xs text-purple-600 border-purple-200 bg-purple-50 mb-2">
                {expense.payType}
              </Badge>
              <h3 className="font-semibold text-lg">{expense.title}</h3>
              <p className="text-sm text-muted-foreground">
                {expense.vendor} &bull; {expense.campaign}
              </p>
            </div>
            <div className="col-span-1 md:text-right">
              <p className="font-semibold text-lg">{expense.amount}</p>
              <StatusBadge status={expense.status} />
            </div>
            <div className="col-span-full md:col-span-1 md:col-start-1 flex items-center gap-2 text-sm text-muted-foreground">
              <span>{expense.category}</span>
              <span>{expense.date}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
