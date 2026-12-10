export type Area = { slug: string; name: string; note: string };

export const areas: Area[] = [
  { slug: "kothrud", name: "Kothrud", note: "Including Karve Nagar, Bhusari Colony and Warje." },
  { slug: "baner", name: "Baner", note: "Including Balewadi, Pashan and Sus Road." },
  { slug: "aundh", name: "Aundh", note: "Including Pimple Nilakh and Vishal Nagar." },
  { slug: "hinjewadi", name: "Hinjewadi", note: "Including Mann, Maan and the IT park phases." },
  { slug: "wakad", name: "Wakad", note: "Including Tathawade, Punawale and Kaspate Wasti." },
  { slug: "pimple-saudagar", name: "Pimple Saudagar", note: "Including Pimple Gurav and Rahatani." },
  { slug: "shivajinagar", name: "Shivajinagar", note: "Including Deccan, Model Colony and FC Road." },
  { slug: "koregaon-park", name: "Koregaon Park", note: "Including Mundhwa and Ghorpadi." },
  { slug: "viman-nagar", name: "Viman Nagar", note: "Including Kalyani Nagar and Yerwada." },
  { slug: "kharadi", name: "Kharadi", note: "Including Wagholi and Chandan Nagar." },
  { slug: "magarpatta", name: "Magarpatta", note: "Including Amanora and Hadapsar." },
  { slug: "hadapsar", name: "Hadapsar", note: "Including Fursungi, Manjri and Mohammadwadi." },
  { slug: "pimpri-chinchwad", name: "Pimpri-Chinchwad", note: "Including Akurdi, Nigdi and Chinchwad." },
  { slug: "katraj", name: "Katraj", note: "Including Kondhwa, Bibwewadi and Dhankawadi." },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
