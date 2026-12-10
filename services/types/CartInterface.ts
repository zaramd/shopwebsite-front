interface getCartsApiInterface {
  data: {
    carts: CartInterface[];
    checkout: CheckoutInterface;
  };
}

interface CartInterface {
  id: number;
  qty: number;
  item: {
    id: number;
  };
  product: { id: number };
}

interface CheckoutInterface {
  shipping_method: string;
  shipping_method_prettified: string;
  total_club_point: number;
  total_club_point_prettified: string;
  total_coupon_discount: number;
  total_coupon_discount_prettified: string;
  total_discount: number;
  total_discount_prettified: string;
  total_items_amount: number;
  total_items_amount_prettified: string;
  total_items_count: number;
  total_items_count_prettified: string;
  total_items_discount: number;
  total_items_discount_prettified: string;
  total_pay: number;
  total_pay_prettified: string;
  total_pay_without_shipping: number;
  total_pay_without_shipping_prettified: string;
  total_payable: number;
  total_payable_prettified: string;
  total_shipping: number;
  total_shipping_prettified: string;
  total_special_items_discount: number;
  total_special_items_discount_prettified: string;
  total_tax: number;
  total_tax_prettified: string;
  total_wallet_used: number;
  total_wallet_used_prettified: string;
}

interface AddToCartDataInterface {
  product_item_id: number;
  qty: number;
}
