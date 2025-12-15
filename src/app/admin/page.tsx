import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { orders } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function AdminOrdersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Order Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customerName}</TableCell>
                <TableCell>{order.orderDate}</TableCell>
                <TableCell>
                  <Badge
                    className={cn({
                      'bg-green-100 text-green-800': order.status === 'Completed',
                      'bg-blue-100 text-blue-800': order.status === 'Shipped',
                      'bg-yellow-100 text-yellow-800': order.status === 'Processing',
                      'bg-orange-100 text-orange-800': order.status === 'Pending',
                      'bg-red-100 text-red-800': order.status === 'Cancelled',
                    })}
                  >
                    {order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
