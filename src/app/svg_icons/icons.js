import React from 'react';
import SvgIcon from '@mui/material/SvgIcon';

export const EnlargeIcon = ({fillColor = '#000',width='10px', height='10px'}) => (
    <svg width={width} height={height} viewBox="-0.5 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.5 4.25H6.5C5.43913 4.25 4.42178 4.67142 3.67163 5.42157C2.92149 6.17172 2.5 7.18913 2.5 8.25V18.25C2.5 19.3109 2.92149 20.3283 3.67163 21.0784C4.42178 21.8286 5.43913 22.25 6.5 22.25H16.5C17.5609 22.25 18.5783 21.8286 19.3284 21.0784C20.0786 20.3283 20.5 19.3109 20.5 18.25V13.25"  stroke={fillColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M11.4297 13.38L20.9197 3.89001" stroke={fillColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15.7891 3.25H19.499C20.0295 3.25 20.5382 3.46074 20.9133 3.83582C21.2883 4.21089 21.499 4.71957 21.499 5.25V8.96002" stroke={fillColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export const SettingsIcon = ({fillColor = '#000'}) => (
    `<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="${fillColor || "#000000"}">
        <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.06-.94l2.03-1.58a.5.5 0 0 0 .11-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.007 7.007 0 0 0-1.63-.94L14.5 2.5a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 0-.5.5l-.38 2.38a7.007 7.007 0 0 0-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.72 8.84a.5.5 0 0 0 .11.64l2.03 1.58c-.04.3-.06.61-.06.94s.02.64.06.94l-2.03 1.58a.5.5 0 0 0-.11.64l1.92 3.32c.13.22.4.31.64.22l2.39-.96c.5.38 1.04.7 1.63.94l.38 2.38c.05.26.27.45.5.45h4c.23 0 .45-.19.5-.45l.38-2.38c.59-.24 1.13-.56 1.63-.94l2.39.96c.24.09.51 0 .64-.22l1.92-3.32a.5.5 0 0 0-.11-.64l-2.03-1.58zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5S10.07 8.5 12 8.5s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"/>
    </svg>`
)

export function CustomAsteriskIcon(props) {
  return (
<SvgIcon {...props} style={{width:'18px',height:'14px',margin:'0px 2px'}} xmlns="http://www.w3.org/2000/svg" version="1.0" width="16px" height="14px" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">

    <g transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)" fill="var(--connect-color--primary-1)" stroke="none">

    <path d="M2477 5026 c-59 -22 -103 -61 -131 -118 l-26 -52 0 -939 c0 -819 -2 -938 -15 -934 -8 4 -369 211 -802 461 -433 250 -808 459 -832 466 -145 39 -291 -82 -291 -241 0 -55 37 -137 77 -169 16 -14 388 -232 826 -485 486 -280 792 -462 785 -466 -7 -4 -368 -213 -803 -463 -558 -322 -799 -467 -822 -492 -135 -152 -27 -394 177 -394 33 0 72 8 97 20 24 10 206 113 405 228 200 116 547 316 772 446 225 130 413 236 417 236 5 0 10 -424 11 -943 l3 -944 30 -49 c19 -30 49 -60 79 -79 43 -26 59 -30 120 -30 82 1 136 24 181 77 63 75 60 13 65 1039 l5 937 760 -440 c418 -242 787 -453 820 -469 131 -63 270 -17 332 110 42 87 10 220 -67 281 -19 16 -388 232 -820 480 -432 249 -786 453 -787 454 -1 1 219 130 490 286 271 156 632 364 802 463 171 98 321 189 334 200 35 32 71 115 71 166 0 159 -144 278 -291 241 -25 -7 -395 -214 -844 -474 l-800 -462 -5 941 c-5 1030 -2 968 -65 1043 -56 67 -176 99 -258 68z"/>

</g>

</SvgIcon>
  );
}

export function ListFilterIcon(props) {
  return (
    <SvgIcon {...props} viewBox='0 0 24 24' style={{width:'16px',height:'16px',margin:'0px 2px'}}>
      <path d="M22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
    </SvgIcon>
  );
}

export default CustomAsteriskIcon;