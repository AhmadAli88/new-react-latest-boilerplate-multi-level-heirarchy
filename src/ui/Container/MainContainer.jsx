import React, { memo,  } from "react";
const MainContainer = ({
  children,
  className = "",
  style,
}) => {
  return (
    <div style={style} className="bg-mainbg ">
      <div className={`container mx-auto 2xl:px-12 lg:px-8 px-5  ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default memo(MainContainer);