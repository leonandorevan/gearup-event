export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  pricePerDay: number;
  stock: number;
  imageId: string;
  specs: { [key: string]: string };
};

export type Order = {
  id: string;
  customerName: string;
  orderDate: string;
  rentalPeriod: {
    start: string;
    end: string;
  };
  items: {
    productId: string;
    name: string;
    quantity: number;
  }[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Completed' | 'Cancelled';
};
