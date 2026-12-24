import { Button as RACButton, type ButtonProps as RACButtonProps } from 'react-aria-components';
import { cx } from '../../lib/cx';
import { ICON_SLOT } from '../../lib/styles';
import { UserAvatar } from '../Avatar/UserAvatar';
import { AvatarGroup } from '../AvatarGroup/AvatarGroup';
import { buttonLook } from '../Button/buttonStyles';
import type { PickerUser } from './picker';

export interface UserSelectButtonProps extends Omit<RACButtonProps, 'children' | 'className' | 'style' | 'isPending' | 'aria-label'> {
  /** What the button chooses, for example "Assigned users". Screen readers hear it with the names of the selected users. */
  'aria-label': string;
  /** The selected users. Empty: a user icon shows instead of the avatars (Figma state=unselect). */
  users: PickerUser[];
  /** How many avatars show before the "+N" counter. */
  max?: number;
  className?: string;
}

// Figma icons `User` and `chevron-down-small` (24 × 24).
const USER_ICON =
  'M12.0004 3.34998C16.7774 3.35019 20.6508 7.22323 20.6508 12.0004C20.6506 16.7773 16.7773 20.6505 12.0004 20.6508C7.22326 20.6508 3.35022 16.7774 3.35001 12.0004C3.35001 7.2231 7.22313 3.34998 12.0004 3.34998ZM12.0004 16.6508C10.4192 16.6508 8.95521 17.1492 7.75626 17.9984C8.9552 18.8482 10.4189 19.35 12.0004 19.35C13.5812 19.3499 15.044 18.8485 16.2426 17.9994C15.0439 17.1503 13.5814 16.6508 12.0004 16.6508ZM12.0004 4.65076C7.9411 4.65076 4.65079 7.94107 4.65079 12.0004C4.65089 13.9982 5.44901 15.8085 6.74258 17.1332C8.19971 16.016 10.0226 15.35 12.0004 15.35C13.9776 15.3501 15.8003 16.0154 17.2572 17.1322C18.5506 15.8076 19.3499 13.998 19.35 12.0004C19.35 7.9412 16.0595 4.65097 12.0004 4.65076ZM12.0004 6.84998C12.763 6.85003 13.5682 7.00471 14.1879 7.52966C14.8283 8.07261 15.1508 8.90695 15.1508 10.0004C15.1507 11.0865 14.8369 12.0973 14.2973 12.8529C13.7585 13.6072 12.9549 14.1506 12.0004 14.1508C11.0458 14.1508 10.2424 13.6071 9.70352 12.8529C9.16389 12.0973 8.85008 11.0865 8.85001 10.0004C8.85001 8.90671 9.17218 8.0726 9.8129 7.52966C10.4326 7.00464 11.2377 6.84998 12.0004 6.84998ZM12.0004 8.15076C11.3825 8.15076 10.9378 8.28033 10.6527 8.52185C10.3887 8.74572 10.1508 9.16133 10.1508 10.0004C10.1509 10.8466 10.3963 11.5861 10.7611 12.097C11.127 12.6091 11.5746 12.85 12.0004 12.85C12.4262 12.8498 12.8738 12.6092 13.2397 12.097C13.6045 11.5861 13.8499 10.8466 13.85 10.0004C13.85 9.16178 13.6119 8.7458 13.3481 8.52185C13.0631 8.28036 12.6181 8.15081 12.0004 8.15076Z';
const CHEVRON =
  'M7.19038 0.190381C7.44422 -0.0634601 7.85646 -0.0634601 8.1103 0.190381C8.36375 0.444254 8.36401 0.856592 8.1103 1.1103L4.6103 4.6103C4.35659 4.86401 3.94425 4.86375 3.69038 4.6103L0.190381 1.1103C-0.0634602 0.856462 -0.0634602 0.444221 0.190381 0.190381C0.444221 -0.0634602 0.856462 -0.0634602 1.1103 0.190381L4.15034 3.23042L7.19038 0.190381Z';

/** Shows the selected users as avatars and opens a user menu: put both in a DialogTrigger. */
export function UserSelectButton({ users, max = 6, className, 'aria-label': ariaLabel, ...props }: UserSelectButtonProps) {
  const look = buttonLook('default');
  const names = users.slice(0, max).map((user) => user.name);
  if (users.length > max) names.push(`+${users.length - max}`);
  return (
    <RACButton
      {...props}
      aria-label={names.length > 0 ? `${ariaLabel}: ${names.join(', ')}` : ariaLabel}
      className={cx(
        'group inline-flex h-control-height-md shrink-0 cursor-pointer items-center rounded-full px-(--button-padding-x-md) outline-none select-none data-disabled:cursor-default',
        look.root,
        look.shadow,
        className,
      )}
    >
      {({ isDisabled }) => (
        <>
          {users.length > 0 ? (
            // The names are in the button's own name.
            <span aria-hidden className="flex">
              <AvatarGroup size="sm" max={max}>
                {users.map((user) => (
                  <UserAvatar key={user.id} name={user.name} src={user.avatarSrc} />
                ))}
              </AvatarGroup>
            </span>
          ) : (
            <span aria-hidden className={cx(ICON_SLOT, isDisabled ? 'text-interactive-neutral-transparent-icon-disabled' : 'text-content-neutral-icon-default')}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d={USER_ICON} />
              </svg>
            </span>
          )}
          <span aria-hidden className={cx(ICON_SLOT, isDisabled ? 'text-interactive-neutral-transparent-icon-disabled' : 'text-interactive-neutral-transparent-icon-default')}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path transform="translate(7.85 9.85)" d={CHEVRON} />
            </svg>
          </span>
        </>
      )}
    </RACButton>
  );
}
