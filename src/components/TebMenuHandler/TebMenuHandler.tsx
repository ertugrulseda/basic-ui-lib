import React, { useState } from 'react';
import { Icon } from 'tebicons';
import styles from './TebMenuHandler.module.scss';
import { TebMenuHandlerProps } from '../../utils';

const TebMenuHandler: React.FC<TebMenuHandlerProps> = ({
  onClick,
  isToggled = false,
}) => {
  const [active, setActive] = useState<boolean>(isToggled);

  const handleClick = () => {
    setActive(!active);
    onClick?.(active);
  };

  return (
    <div onClick={handleClick} className={styles.toggle}>
      <svg
        style={{
          marginLeft: '-4px',
        }}
        xmlns="
http://www.w3.org/2000/svg
"
        width="28"
        height="80"
        viewBox="0 0 28 80"
        fill="none">
        <g filter="url(#filter0_dd_1194_1262)">
          <path
            d="M4 4C4 10.6274 9.37258 16 16 16C20.4183 16 24 19.5817 24 24V56C24 60.4183 20.4183 64 16 64C9.37258 64 4 69.3726 4 76V4Z"
            fill="white"
          />
        </g>
        <defs>
          <filter
            id="filter0_dd_1194_1262"
            x="0"
            y="0"
            width="28"
            height="80"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.501961 0 0 0 0 0.501961 0 0 0 0 0.501961 0 0 0 0.1 0"
            />
            <feBlend
              mode="normal"
              in2="BackgroundImageFix"
              result="effect1_dropShadow_1194_1262"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="0.5" />
            <feGaussianBlur stdDeviation="1" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.501961 0 0 0 0 0.501961 0 0 0 0 0.501961 0 0 0 0.1 0"
            />
            <feBlend
              mode="normal"
              in2="effect1_dropShadow_1194_1262"
              result="effect2_dropShadow_1194_1262"
            />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="effect2_dropShadow_1194_1262"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
      <Icon
        width={16}
        height={16}
        name={active ? 'left' : 'right'}
        style={
          {
            position: 'absolute',
            top: '38%',
            left: '4%',
          } as React.CSSProperties
        }
      />
    </div>
  );
};

export default TebMenuHandler; 