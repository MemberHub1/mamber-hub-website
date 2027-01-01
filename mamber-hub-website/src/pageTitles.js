// Page titles used when the visitor moves between pages inside the app.
// The first load gets the same titles from functions/_middleware.js (server HTML).
// Keep the two lists in step.
import { GUIDE_PAGES } from "./guides";

export const PAGE_TITLES = {
  ...Object.fromEntries(Object.entries(GUIDE_PAGES).map(([path, { title }]) => [path, title])),
  "/": "Mamber Digital Solutions | Mamber Hub & School Management System, Lahore",
  "/about": "About Mamber Digital Solutions | Software Company in Lahore",
  "/contact": "Contact Mamber Digital Solutions | Lahore",
  "/mamber-hub": "Mamber Hub Paid Video Groups App | Mamber Digital Solutions",
  "/school-management": "School Management System for Private Schools | Mamber Digital Solutions",
  "/school-management/privacy-policy": "School Management Privacy Policy | Mamber Digital Solutions",
  "/qissabaaz/privacy-policy": "Qissabaaz Privacy Policy | Mamber Digital Solutions",
  "/qissabaaz/terms": "Qissabaaz Terms and Conditions | Mamber Digital Solutions",
  "/qissabaaz/child-safety": "Qissabaaz Child Safety Standards | Mamber Digital Solutions",
  "/qissabaaz/delete-account": "Delete Your Qissabaaz Account | Mamber Digital Solutions",
  "/food-pos": "Food POS: Offline Billing App for Pizza and Burger Shops | Qamar Sons",
  "/diagnostic-lab": "Qamar Diagnostic Lab Software for Laboratories | Mamber Digital Solutions",
  "/vanly": "VANLY Van and Pick & Drop Manager App | Mamber Digital Solutions",
  "/vanly/privacy": "VANLY Privacy Policy | Mamber Digital Solutions",
  "/vanly/delete-account": "Delete Your VANLY Account | Mamber Digital Solutions",
  "/gorento": "GORENTO Car Rental Management App for Rent a Car | Mamber Digital Solutions",
  "/privacy-policy": "Privacy Policy | Mamber Digital Solutions",
  "/terms": "Terms and Conditions | Mamber Digital Solutions",
  "/delete-account": "Delete Your Mamber Hub Account | Mamber Digital Solutions",
};
