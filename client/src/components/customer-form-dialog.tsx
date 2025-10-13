import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CustomerFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: {
    id: string;
    name: string;
    country: string;
    county: string;
    city: string;
    postalAddress: string;
    phoneNumber: string;
    email: string;
    referrer: string;
  };
  onSubmit: (data: {
    name: string;
    country: string;
    county: string;
    city: string;
    postalAddress: string;
    phoneNumber: string;
    email: string;
    referrer: string;
  }) => void;
}

export function CustomerFormDialog({
  open,
  onOpenChange,
  initialData,
  onSubmit,
}: CustomerFormDialogProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [country, setCountry] = useState(initialData?.country || "");
  const [county, setCounty] = useState(initialData?.county || "");
  const [city, setCity] = useState(initialData?.city || "");
  const [postalAddress, setPostalAddress] = useState(initialData?.postalAddress || "");
  const [phoneNumber, setPhoneNumber] = useState(initialData?.phoneNumber || "");
  const [email, setEmail] = useState(initialData?.email || "");
  const [referrer, setReferrer] = useState(initialData?.referrer || "site");

  // Update form when initialData changes (for editing)
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setCountry(initialData.country);
      setCounty(initialData.county);
      setCity(initialData.city);
      setPostalAddress(initialData.postalAddress);
      setPhoneNumber(initialData.phoneNumber);
      setEmail(initialData.email);
      setReferrer(initialData.referrer);
    } else {
      setName("");
      setCountry("");
      setCounty("");
      setCity("");
      setPostalAddress("");
      setPhoneNumber("");
      setEmail("");
      setReferrer("site");
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      country,
      county,
      city,
      postalAddress,
      phoneNumber,
      email,
      referrer,
    });
    setName("");
    setCountry("");
    setCounty("");
    setCity("");
    setPostalAddress("");
    setPhoneNumber("");
    setEmail("");
    setReferrer("site");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-customer-form">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Customer" : "Add New Customer"}</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update customer details below."
              : "Add a new customer to your database."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Client Name</Label>
              <Input
                id="name"
                placeholder="e.g., Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-testid="input-customer-name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="e.g., jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  data-testid="input-customer-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  placeholder="e.g., +1 234 567 8900"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  data-testid="input-customer-phone"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  placeholder="e.g., USA"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                  data-testid="input-customer-country"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="county">County/State</Label>
                <Input
                  id="county"
                  placeholder="e.g., California"
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  required
                  data-testid="input-customer-county"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  placeholder="e.g., San Francisco"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  data-testid="input-customer-city"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="postalAddress">Postal Address</Label>
              <Input
                id="postalAddress"
                placeholder="e.g., 123 Main Street, Apt 4B"
                value={postalAddress}
                onChange={(e) => setPostalAddress(e.target.value)}
                required
                data-testid="input-customer-address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="referrer">Referrer</Label>
              <Select value={referrer} onValueChange={setReferrer}>
                <SelectTrigger id="referrer" data-testid="select-customer-referrer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="site">Website</SelectItem>
                  <SelectItem value="messenger">Messenger</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="referral">Referral</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-customer">
              Cancel
            </Button>
            <Button type="submit" data-testid="button-save-customer">
              {initialData ? "Update Customer" : "Add Customer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
