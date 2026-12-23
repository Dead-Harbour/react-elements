import './styles/badge.scss';
import { Button, type ButtonProps } from '>buttons/button/Button';
import { theme } from '@dead-harbour/scss-rigging/themes';
import { getClassName } from '@dead-harbour/shipshape/props';
import type { ReactNode } from 'react';

export interface BadgeProps extends ButtonProps {
    group?: ReactNode;
}

export function Badge({ children, className, group, ...props }: Readonly<BadgeProps>) {
    return (
        <Button className={getClassName('badge', className)} noDefaultClassName {...props}>
            {group && <span className={getClassName('sect group', theme().withBackground('main').toClassName())}>{group}</span>}

            <span className='sect text'>{children}</span>
        </Button>
    );
}
