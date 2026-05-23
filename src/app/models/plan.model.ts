interface Plan {
  id: 'free' | 'premium' | 'premium-ultra';
  name: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  buttonText: string;
  buttonColor: string;
}