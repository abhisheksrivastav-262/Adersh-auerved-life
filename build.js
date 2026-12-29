import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
const routes = {'products':'Product Catalogue','about':'About Us','contact':'Contact','faq':'Frequently Asked Questions','privacy-policy':'Privacy Policy','disclaimer':'Health Information Disclaimer','mens-wellness':'Product Catalogue','digestive-health':'Product Catalogue','piles-care':'Product Catalogue'};
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for(const file of ['index.html','src.js','catalog.js','styles.css']) await cp(file,'public/'+file);
const template=await readFile('index.html','utf8');
for(const [route,title] of Object.entries(routes)){
 const dir='public/'+route;
 await mkdir(dir,{recursive:true});
 await writeFile(dir+'/index.html',template.replace('<title>Adersh auerved life | Ayurvedic Product Distributor</title>',`<title>${title} | Adersh auerved life</title>`));
}
await writeFile('public/404.html',template.replace('<title>Adersh auerved life | Ayurvedic Product Distributor</title>','<title>Page not found | Adersh auerved life</title>'));
await cp('public','dist',{recursive:true});
console.log('Static site written to dist/ and public/');
