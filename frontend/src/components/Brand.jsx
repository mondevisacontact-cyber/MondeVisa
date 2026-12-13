import React from 'react';
import {Plane} from 'lucide-react';

export default function Brand({light=false}){
  return <a href="/" className={`brand ${light?'brand-light':''}`}>
    <span className="brand-mark">
      <img className="brand-earth" src="/mondevisa-earth.svg" alt="" aria-hidden="true" />
      <Plane size={12} className="brand-plane" />
    </span>
    <span>MondeVisa<span className="brand-dot">.</span><small>Your journey. Our guidance.</small></span>
  </a>
}
