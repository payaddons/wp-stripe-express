import React, { HTMLAttributes } from 'react';
import classnames from 'classnames';

type Props = {
  theme?: string;
  className?: string;
  children: React.ReactNode;
  rest?: HTMLAttributes<HTMLElement>;
};

export default React.forwardRef<HTMLDivElement, Props>(
  ({ theme, className, children, ...rest }, ref) => {
    const cls = classnames(
      'stripe-express',
      { ['theme--' + theme]: !!theme },
      className
    );
    return (
      <div className={cls} {...rest} ref={ref}>
        {children}
      </div>
    );
  }
);
