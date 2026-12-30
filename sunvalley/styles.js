// Отделка привязана к жильцам, а не к положению квартиры на плане.
const timber={
 classic:[0xb9875d,0xbf9269,0xb88960,0xc39770,0xc19165],
 birch:[0xd7b995,0xd8bd9b,0xd2b390,0xe0c3a2,0xd9ba97],
 smoked:[0x845e4c,0x8b6551,0x795846,0x926a52,0x805d4e],
 honey:[0xc0915e,0xc5986b,0xc79862,0xcfa372,0xc69969]
}
const flatFinishes={
 family:{sage:0x467576,pine:0x255155,clay:0xcf693e,linen:0xf1cd87,plank:timber.honey},
 nordic:{sage:0xa4b4aa,pine:0x647c71,walnut:0xba9368,oak:0xd1ad80,clay:0x967456,linen:0xe1dbcf,plank:timber.birch},
 studio:{sage:0x284657,pine:0x1d2f38,clay:0xca7044,linen:0xa5b9bb,walnut:0x764a35,plank:timber.smoked},
 cottage:{sage:0x8c4850,pine:0x526650,clay:0xb57d45,linen:0xdcbf96,walnut:0x79492e,plank:timber.honey},
 garden:{sage:0x436952,pine:0x2c4c40,linen:0xd8cd9e,clay:0xbd6747,oak:0xbf9065,plank:timber.birch},
 loft:{sage:0x3d4143,pine:0x292c2b,linen:0x978674,clay:0xb45e38,brass:0xb07548,oak:0x9c6038,plank:timber.smoked},
 gallery:{sage:0x41484b,pine:0x414748,clay:0xa85737,linen:0xc7bfb2,walnut:0x654432,plank:timber.classic},
 tea:{sage:0x8b8865,pine:0x595844,clay:0xa7553b,linen:0xe7d7b8,walnut:0x784a31,oak:0xc49763,plank:timber.honey}
}
const flatStyles={49:'family',50:'nordic',51:'studio',52:'cottage',53:'garden',54:'loft',55:'gallery',56:'tea'}
function flatStyle({number}){
 const defaultAccent=[0x779184,0xb57254,0x496579,0x66704a,0x986578,0x326c69,0xb77633,0x617591][number-41]
 return {milk:0xfff6e4,sage:defaultAccent??0x779184,linen:0xdbcbb5,clay:0xbb6543,walnut:0x875739,oak:0xb77e50,
  pine:0x285149,brass:0xc99656,plank:timber.classic,...flatFinishes[flatStyles[number]]}
}
