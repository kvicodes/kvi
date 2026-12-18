import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom'
import { localize, useLocale } from '../lib/locale.js'

/**
 * react-router's Link and NavLink, made locale-aware: on a Hindi page, a link
 * to a page that has a Hindi version goes to /hi/... Use these everywhere.
 */
export function Link({ to, ...rest }) {
  return <RouterLink to={localize(to, useLocale())} {...rest} />
}

export function NavLink({ to, ...rest }) {
  return <RouterNavLink to={localize(to, useLocale())} {...rest} />
}
