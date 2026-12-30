// Отделка привязана к жильцам, а не к положению квартиры на плане.
const timber={
 classic:[0xb9875d,0xbf9269,0xb88960,0xc39770,0xc19165],
 birch:[0xd7b995,0xd8bd9b,0xd2b390,0xe0c3a2,0xd9ba97],
 smoked:[0x845e4c,0x8b6551,0x795846,0x926a52,0x805d4e],
 honey:[0xc0915e,0xc5986b,0xc79862,0xcfa372,0xc69969]
}
const flatFinishes={
 stars:{sage:0x526d8b,pine:0x273f5e,clay:0xc97343,linen:0xf2dbaf,walnut:0x896446,plank:timber.honey},
 reed:{sage:0x798c70,pine:0x405549,clay:0xcb855d,linen:0xf1e2c9,walnut:0xa37b51,plank:timber.birch},
 lagoon:{sage:0x367678,pine:0x24474e,clay:0xd68257,linen:0xeee1c9,walnut:0x9b7251,plank:timber.classic},
 pottery:{sage:0xa04936,pine:0x68372f,clay:0xd58d60,linen:0xf3debe,walnut:0x88563b,plank:timber.honey},
 atelier:{sage:0x80546a,pine:0x533c54,clay:0xbb705e,linen:0xe5d4c3,walnut:0x996f55,plank:timber.birch},
 jazz:{sage:0x37524c,pine:0x223333,clay:0xbe7940,linen:0xe0cca6,walnut:0x805038,plank:timber.smoked},
 mocha:{sage:0x80614b,pine:0x42342f,clay:0xc6784f,linen:0xefdbb6,walnut:0x71452d,plank:timber.classic},
 cabin:{sage:0x56657b,pine:0x353d51,clay:0xb9573a,linen:0xeed4a8,walnut:0xaa7041,plank:timber.honey},
 family:{sage:0x467576,pine:0x255155,clay:0xcf693e,linen:0xf1cd87,plank:timber.honey},
 nordic:{sage:0xa4b4aa,pine:0x647c71,walnut:0xba9368,oak:0xd1ad80,clay:0x967456,linen:0xe1dbcf,plank:timber.birch},
 studio:{sage:0x284657,pine:0x1d2f38,clay:0xca7044,linen:0xa5b9bb,walnut:0x764a35,plank:timber.smoked},
 cottage:{sage:0x8c4850,pine:0x526650,clay:0xb57d45,linen:0xdcbf96,walnut:0x79492e,plank:timber.honey},
 garden:{sage:0x436952,pine:0x2c4c40,linen:0xd8cd9e,clay:0xbd6747,oak:0xbf9065,plank:timber.birch},
 loft:{sage:0x3d4143,pine:0x292c2b,linen:0x978674,clay:0xb45e38,brass:0xb07548,oak:0x9c6038,plank:timber.smoked},
 gallery:{sage:0x41484b,pine:0x414748,clay:0xa85737,linen:0xc7bfb2,walnut:0x654432,plank:timber.classic},
 seashore:{sage:0x377986,pine:0x22556a,linen:0xe7cfa9,clay:0xdb8648,walnut:0x94623f,plank:timber.honey},
 riviera:{sage:0x52748b,pine:0x26577d,linen:0xf2e6cc,clay:0xc05a3a,walnut:0xb17d51,plank:timber.birch},
 cinema:{sage:0x32534f,pine:0x1b3635,linen:0xd8c1a5,clay:0xbc6643,walnut:0x704834,plank:timber.smoked},
 classic:{sage:0x7d8a89,pine:0x365254,linen:0xe8d7be,clay:0x934851,walnut:0x805137,plank:timber.honey},
 paris:{sage:0x704052,pine:0x495e52,linen:0xe6c9af,clay:0xc4806e,walnut:0x78432e,plank:timber.honey},
 foundry:{sage:0x395058,pine:0x1e3437,linen:0xa59786,clay:0xbc6034,walnut:0x714132,plank:timber.smoked},
 journey:{sage:0x536751,pine:0x273d3b,linen:0xe5cda3,clay:0xa45730,walnut:0x855b3b,plank:timber.honey},
 meadow:{sage:0x819a73,pine:0x385f54,linen:0xeaddc1,clay:0xc78946,walnut:0xa87548,plank:timber.birch},
 tea:{sage:0x8b8865,pine:0x595844,clay:0xa7553b,linen:0xe7d7b8,walnut:0x784a31,oak:0xc49763,plank:timber.honey}
}
const flatStyles={33:'stars',34:'reed',35:'lagoon',36:'pottery',37:'atelier',38:'jazz',39:'mocha',40:'cabin',
 49:'family',50:'nordic',51:'studio',52:'cottage',53:'garden',54:'loft',55:'gallery',56:'tea',
 57:'seashore',58:'riviera',59:'cinema',60:'classic',61:'paris',62:'foundry',63:'journey',64:'meadow'}
function flatStyle({number}){
 const defaultAccent=[0x779184,0xb57254,0x496579,0x66704a,0x986578,0x326c69,0xb77633,0x617591][number-41]
 return {milk:0xfff6e4,sage:defaultAccent??0x779184,linen:0xdbcbb5,clay:0xbb6543,walnut:0x875739,oak:0xb77e50,
  pine:0x285149,brass:0xc99656,plank:timber.classic,...flatFinishes[flatStyles[number]]}
}
