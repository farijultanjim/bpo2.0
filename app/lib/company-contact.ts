export const CONTACT_EMAIL = "contact@nexggs.com";

export const CONTACT_PHONE = "+974 5055 5563";
export const BD_PHONE = "+880 1681 640047";
export const phoneHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

export const GLOBAL_OFFICES = [
  {
    city: "New York",
    address: "47 Macdonough St, Apt 01, Brooklyn, NY 11216",
    iconPath: "/images/cities/new-york.svg",
  },
  {
    city: "Dubai",
    address: "B1906 East Wing, Latifa Towers, Sheikh Zayed Rd",
    phone: CONTACT_PHONE,
    iconPath: "/images/cities/dubai.svg",
  },
  {
    city: "Dhaka",
    address: "Gulshan Avenue, Level-06, Dhaka - 1212, Bangladesh",
    phone: BD_PHONE,
    iconPath: "/images/cities/dhaka.svg",
  },
];
