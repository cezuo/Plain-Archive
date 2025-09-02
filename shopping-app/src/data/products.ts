// src/data/products.ts
import type { Product } from "../components/products/ProductCard";

const SMLXL = ["S","M","L","XL"];
const OS    = ["OS"];

export const products: Product[] = [
  { id:"painted-denim",       title:"Ance Studio Painted Denim", price:22000, imageUrl:"/images/drip10.png", slug:"painted-denim",
    description:"Hand-painted denim with unique artistic details. Premium cotton construction with a relaxed fit.",
    properties:["100% Cotton","Hand-painted details","Relaxed fit","Machine washable"], sizes:SMLXL },

  { id:"poem-check-shirt",    title:"Poem Check Shirt", price:16000, imageUrl:"/images/drip2.jpg", slug:"poem-check-shirt",
    description:"Classic check pattern shirt with poetic text details. Comfortable cotton blend for everyday wear.",
    properties:["Cotton blend","Check pattern","Regular fit","Button closure", "Sizes: S, M, L, XL"], sizes:SMLXL },

  { id:"arr-knit-jersey",     title:"ARR Knit Jersey", price:15000, imageUrl:"/images/drip1.jpg", slug:"arr-knit-jersey",
    description:"Soft knit jersey with ARR branding. Lightweight and breathable for all-day comfort.",
    properties:["Knit fabric","Lightweight","Breathable","Logo branding", "Sizes: S, XL"], sizes:SMLXL },

  { id:"plaid-sherpa-hoodie", title:"Plaid Sherpa Hoodie", price:24000, imageUrl:"/images/drip4.jpg", slug:"plaid-sherpa-hoodie",
    description:"Cozy sherpa-lined hoodie with plaid pattern. Perfect for cold weather with adjustable hood.",
    properties:["Sherpa lining","Plaid pattern","Adjustable hood","Kangaroo pocket","Size: S"], sizes:SMLXL },

  { id:"lacoste-croc-stripe", title:"Lacoste Croc Stripe Shirt", price:18500, imageUrl:"/images/drip3.jpg", slug:"lacoste-croc-stripe",
    description:"Classic Lacoste polo with signature crocodile logo and stripe details. Premium pique cotton.",
    properties:["Pique cotton","Crocodile logo","Stripe details","Classic fit", "Size:L"], sizes:SMLXL },

  { id:"orb-leather-duffle",  title:"Vivienne Orb Leather Duffle", price:48000, imageUrl:"/images/drip8.jpg", slug:"orb-leather-duffle",
    description:"Luxury leather duffle bag with iconic Vivienne Westwood orb logo. Spacious interior with premium hardware.",
    properties:["Genuine leather","Orb logo","Spacious interior","Premium hardware", "Size: OS"], sizes:OS },

  { id:"umbro-track-jacket",  title:"Umbro Track Jacket", price:19800, imageUrl:"/images/drip5.jpg", slug:"umbro-track-jacket",
    description:"Retro Umbro track jacket with classic sporty design. Lightweight polyester with full zip closure.",
    properties:["Polyester blend","Full zip","Retro design","Side pockets", "Sizes: S,XL"], sizes:SMLXL },

  { id:"palace-brazil-jacket",title:"Palace Brazil Jacket", price:21000, imageUrl:"/images/drip6.jpg", slug:"palace-brazil-jacket",
    description:"Limited edition Palace Brazil jacket with vibrant colors and signature branding. Streetwear essential.",
    properties:["Limited edition","Vibrant colors","Palace branding","Streetwear style", "Size: M"], sizes:SMLXL },

  { id:"wide-raw-denim",      title:"Our legacy Wide Raw Denim", price:19000, imageUrl:"/images/drip7.jpg", slug:"wide-raw-denim",
    description:"Wide-leg raw denim jeans from Our Legacy. Unwashed selvedge denim with room for natural fading.",
    properties:["Raw denim","Wide leg","Selvedge","Unwashed", "Sizes: S, M, XL"], sizes:SMLXL },

  { id:"halfmoon-bag",        title:"Half-Moon Shoulder Bag", price:26000, imageUrl:"/images/drip9.webp", slug:"halfmoon-bag",
    description:"Minimalist half-moon shaped shoulder bag. Soft leather construction with adjustable strap.",
    properties:["Soft leather","Half-moon shape","Adjustable strap","Minimalist design", "Size: OS"], sizes:OS },

  { id:"online-shorts",       title:"Vetements Online Shorts", price:17500, imageUrl:"/images/drip12.jpg", slug:"online-shorts",
    description:"All cotton construction with a comfortable fit. Subtle details and a clean finish. Ships worldwide. Limited stock.",
    properties:["100% Cotton","Comfortable fit","Subtle details","Limited stock", "Size: XL"], sizes:SMLXL },

  { id:"diesel-1978",         title:"Diesel 1978 Tee", price:12000, imageUrl:"/images/drip13.jpg", slug:"diesel-1978",
    description:"Vintage-inspired Diesel tee with 1978 branding. Soft cotton jersey with distressed graphics.",
    properties:["Cotton jersey","Vintage inspired","Distressed graphics","Regular fit", "Size: L"], sizes:SMLXL },

  { id:"zmg-office-tee",      title:"ZMG Office Tee", price:12000, imageUrl:"/images/drip14.jpg", slug:"zmg-office-tee",
    description:"Contemporary office-inspired tee with ZMG branding. Clean design with premium cotton construction.",
    properties:["Premium cotton","Contemporary design","ZMG branding","Clean finish", "Size: L"], sizes:SMLXL },

  { id:"cdg-leopard-knit",    title:"CDG Leopard Knit", price:24000, imageUrl:"/images/drip15.jpg", slug:"cdg-leopard-knit",
    description:"Comme des Garçons leopard print knit sweater. Luxurious wool blend with avant-garde design.",
    properties:["Wool blend","Leopard print","Avant-garde design","CDG branding", "Size: M"], sizes:SMLXL },

  { id:"murakami-shirt",      title:"Murakami Face Shirt", price:30000, imageUrl:"/images/drip 16.png", slug:"murakami-shirt",
    description:"Exclusive Murakami collaboration shirt featuring iconic face graphics. Limited edition art piece.",
    properties:["Limited edition","Murakami artwork","Face graphics","Art collaboration", "Size: XS"], sizes:SMLXL },
];

export const findBySlug = (slug: string) => products.find(p => p.slug === slug);
export const formatUSD = (cents: number) => `$${(cents / 100).toFixed(2)} USD`;
