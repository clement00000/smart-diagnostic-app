// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].
function distance(a,b){
  if(!a || !b || a.length!==b.length){
    throw new Error('distance : les deux vecteurs doivent avoir la même longueur.');
  }
  let s=0;
  for(let i=0;i<a.length;i++){
    const diff=a[i]-b[i];
    s+=diff*diff;
  }
  return Math.sqrt(s);
}
function classify(samples,v,k,maxDistance){
  if(!Array.isArray(samples) || samples.length<k){
    throw new Error('classify : pas assez d\'exemples (' +
      (Array.isArray(samples)?samples.length:0) + ' < ' + k + ').');
  }
  const scored=samples.map(function(s){
    return {label:s.label, dist:distance(s.v,v)};
  });
  scored.sort(function(x,y){ return x.dist-y.dist; });
  const voisins=scored.slice(0,k);
  const votes=[0,0,0];
  for(let i=0;i<voisins.length;i++){
    votes[voisins[i].label]++;
  }
  const d=voisins.length>0 ? voisins[0].dist : Infinity;
  let label=-1;
  if(d<=maxDistance){
    for(let c=0;c<3;c++){
      if(votes[c]>k/2){ label=c; break; }
    }
  }
  return {label:label, votes:votes, d:d};
}
