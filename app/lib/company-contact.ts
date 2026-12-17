export const CONTACT_EMAIL = "contact@nexg.com";

export const CONTACT_PHONE = "+1 (800) 592-7489";
export const phoneHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

export const GLOBAL_OFFICES = [
  {
    city: "New York",
    address: "47 Macdonough St, Apt 01, Brooklyn, NY 11216",
    phone: CONTACT_PHONE,
    iconPath: "/images/cities/new-york.svg",
  },
  {
    city: "Dubai",
    address: "B1906 East Wing, Latifa Towers, Sheikh Zayed Rd",
    phone: "+971 50 196 6827",
    iconPath: "/images/cities/dubai.svg",
  },
  {
    city: "Dhaka",
    address: "Gulshan Avenue, Level-06, Dhaka - 1212, Bangladesh",
    phone: "+880 1880 858701",
    iconPath: "/images/cities/dhaka.svg",
  },
];
