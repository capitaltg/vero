import { Label } from '@/components/Label';
import { useAriaDisabled, useAriaLabelled } from '@/hooks';
import { styles } from '@/lib/styles';
import { cn } from '@/lib/utils';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { Circle } from 'lucide-react';
import * as React from 'react';
import { useId } from 'react';
import { RadioProps } from '../types';
import { getCheckedProp } from '../utils';

export const radioCircleClasses =
  'aspect-square h-5 w-5 rounded-full border-2 border-gray-500 text-primary-400 ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[state=checked]:border-primary-400 ';

export const RadioDefault = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioProps
>(
  (
    { id, label, description, isChecked, isDisabled, className, 'aria-label': ariaLabel, ...props },
    ref,
  ) => {
    // The label points at the control with htmlFor, so the control always needs an id. Without
    // one, clicking the label text would do nothing.
    const generatedId = useId();
    const controlId = id ?? generatedId;
    // Radios are a group navigated with the arrow keys; let focus move on from a disabled one.
    const disabledProps = useAriaDisabled({ isDisabled, allowNavigationKeys: true });
    const { ariaProps, labelId, descriptionId } = useAriaLabelled({
      label,
      description,
      'aria-label': ariaLabel,
    });

    return (
      <div
        className={cn(
          'vero-radio',
          'flex items-start gap-2',
          isDisabled && 'cursor-not-allowed opacity-50 [&>*]:cursor-not-allowed',
        )}
      >
        <RadioGroupPrimitive.Item
          ref={ref}
          className={cn(styles.focusRing, styles.focusRingSm, radioCircleClasses, className)}
          id={controlId}
          {...getCheckedProp(isChecked)}
          {...props}
          {...disabledProps}
          {...ariaProps}
        >
          <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
            <Circle className="h-3 w-3 fill-current text-current" />
          </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
        <div className="mt-[3px] flex flex-col">
          {label ? (
            <Label
              className={cn(
                !isDisabled && 'cursor-pointer',
                isDisabled && 'pointer-events-none cursor-not-allowed',
              )}
              htmlFor={controlId}
              id={labelId}
            >
              {label}
            </Label>
          ) : null}
          {description ? (
            <Label
              className={cn(
                !isDisabled && 'cursor-pointer',
                isDisabled && 'pointer-events-none cursor-not-allowed',
              )}
              htmlFor={controlId}
            >
              <span className="inline-block pt-1 text-sm text-muted-foreground" id={descriptionId}>
                {description}
              </span>
            </Label>
          ) : null}
        </div>
      </div>
    );
  },
);

RadioDefault.displayName = 'RadioDefault';
