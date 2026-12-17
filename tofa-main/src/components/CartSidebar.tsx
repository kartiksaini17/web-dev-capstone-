import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";

const CartSidebar = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const total = getTotalPrice();

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setIsProcessing(true);
    
    try {
      // Prompt for email
      const email = prompt("Please enter your email address for order confirmation:");
      
      if (!email) {
        toast.error("Email is required to proceed with checkout");
        setIsProcessing(false);
        return;
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        toast.error("Please enter a valid email address");
        setIsProcessing(false);
        return;
      }

      // Save each cart item to Supabase
      for (const item of cart) {
        const { error } = await supabase
          .from('orders')
          .insert({
            email: email,
            item_name: item.name,
            category: item.category,
            quantity: item.quantity,
            item_price: item.price,
            total_cost: item.price * item.quantity
          });

        if (error) {
          console.error('Error saving order:', error);
          toast.error("Failed to save order. Please try again.");
          setIsProcessing(false);
          return;
        }
      }

      // Build cart summary for Google Form pre-fill
      const cartSummary = cart.map(item => 
        `${item.name} (${item.category}) x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}`
      ).join(', ');
      
      const totalPrice = `₹${total.toFixed(2)}`;
      
      // Google Form base URL
      const baseUrl = "https://docs.google.com/forms/d/e/1FAIpQLSf9aboPXWldlnWJEJbNaxazgt8M55NwYg1u4W_Abk7paYYdbg/viewform";
      
      // Pre-fill parameters (replace entry IDs with your actual form field IDs)
      const params = new URLSearchParams({
        'entry.123456789': email,        // Replace with your "Email" field ID
        'entry.987654321': cartSummary,  // Replace with your "Order Details" field ID
        'entry.111222333': totalPrice,   // Replace with your "Total Price" field ID
        'entry.444555666': cart.reduce((sum, item) => sum + item.quantity, 0).toString() // Number of items
      });
      
      const prefilledUrl = `${baseUrl}?${params.toString()}`;
      
      toast.success("Order saved! Redirecting to complete your order...");
      
      // Clear cart and redirect
      clearCart();
      
      setTimeout(() => {
        window.location.href = prefilledUrl;
      }, 1500);
      
    } catch (error) {
      console.error('Error during checkout:', error);
      toast.error("Something went wrong. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <SheetHeader>
        <SheetTitle className="font-serif text-2xl">Shopping Cart</SheetTitle>
      </SheetHeader>

      <div className="flex-1 overflow-y-auto py-6">
        {cart.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">Your cart is empty</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b border-border">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{item.name}</h4>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                  <p className="text-primary font-semibold mt-1">₹{item.price}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 ml-auto text-destructive"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="border-t border-border pt-4 space-y-4">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Items:</span>
              <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-primary">₹{total.toFixed(2)}</span>
            </div>
          </div>
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-base py-6"
            onClick={handleCheckout}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Proceed to Checkout"}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Orders are saved & you'll be redirected to complete checkout
          </p>
        </div>
      )}
    </div>
  );
};

export default CartSidebar;
