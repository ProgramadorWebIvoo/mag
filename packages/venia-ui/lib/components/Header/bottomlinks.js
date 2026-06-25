import React from 'react';
import { ShoppingBag, Search, Home, Heart, User } from 'react-feather';
import { Link, useLocation } from 'react-router-dom';
import { mergeClasses } from '../../classify';
import defaultClasses from './bottomlinks.css';
import { useCartTrigger } from '@magento/peregrine/lib/talons/Header/useCartTrigger';
import { GET_ITEM_COUNT_QUERY } from './cartTrigger.gql';
import { useTheme } from '../App/theme';

const Bottomlinks = () => {
    const classes = mergeClasses(defaultClasses);
    const { isDark } = useTheme();
    const { pathname } = useLocation();

    const { itemCount } = useCartTrigger({
        queries: {
            getItemCountQuery: GET_ITEM_COUNT_QUERY
        }
    });

    const itemCountDisplay = itemCount > 99 ? '99+' : itemCount;
    console.log('itemCount', itemCount);

    return (
        <div className={isDark ? classes.bottomroot_dark : classes.bottomroot}>
            <Link path="/" to={''}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.1697 2.40932L3.16972 7.79932C2.43214 8.36725 2 9.24541 2 10.1763V20C2 21.6569 3.34315 23 5 23H19C20.6569 23 22 21.6569 22 20V10.1763C22 9.24541 21.5679 8.36725 20.8303 7.79932L13.8303 2.40932C12.7515 1.57863 11.2485 1.57863 10.1697 2.40932Z" fill={pathname === '/' ? '#00A86B' : '#BCC1C3'} />
                    <path d="M9 17C9 15.8954 9.89543 15 11 15H13C14.1046 15 15 15.8954 15 17V23H9V17Z" fill={pathname === '/' ? '#66CBA6' : '#DCDFE0'} />
                </svg>
            </Link>
            <Link path="/searchpage" to={'/searchpage'}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_8218_2346)">
                        <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" fill={pathname === '/searchpage' ? '#66CBA6' : '#DCDFE0'} />
                        <path d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z" stroke={pathname === '/searchpage' ? '#00A86B' : '#BCC1C3'} stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M13 10C13 8.34315 11.6569 7 10 7" stroke={pathname === '/searchpage' ? '#00A86B' : '#BCC1C3'} stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M22 22L16 16" stroke={pathname === '/searchpage' ? '#00A86B' : '#BCC1C3'} stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                    </g>
                    <defs>
                        <clipPath id="clip0_8218_2346">
                            <rect width="24" height="24" fill="white" />
                        </clipPath>
                    </defs>
                </svg>
            </Link>
            {/* <CartTrigger /> */}
            <Link path="/cart" to={'/cart'}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.03388 9.76634C3.15587 8.20486 4.45854 7 6.02477 7H17.9752C19.5415 7 20.8441 8.20486 20.9661 9.76634L21.7474 19.7663C21.8836 21.51 20.5054 23 18.7565 23H5.24352C3.49456 23 2.11641 21.51 2.25263 19.7663L3.03388 9.76634Z" fill={pathname === '/cart' ? '#00A86B' : '#BCC1C3'} />
                        <path d="M17 11V7C17 4.23858 14.7614 2 12 2V2C9.23858 2 7 4.23858 7 7V11" stroke={pathname === '/cart' ? '#66CBA6' : '#DCDFE0'} stroke-width="3" stroke-linecap="round" />
                    </svg>
                    {itemCount > 0 && (
                        <div
                            style={{
                                position: 'absolute',
                                top: '-4px',
                                right: '-4px',
                                fontSize: '12px',
                                background: '#00A86B',
                                color: '#FFF',
                                width: '14px',
                                height: '14px',
                                borderRadius: '24px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center'
                            }}
                        >
                            {itemCountDisplay}
                        </div>
                    )}
                </div>
            </Link>
            <Link path="/wishlistpage" to={'/wishlistpage'}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.31816 4.5C8.42966 4.5 9.66581 5.25723 10.725 6.38782L10.8718 6.55171L11.9824 7.79138L13.1003 6.55837L13.2521 6.39096C14.2691 5.30422 15.4206 4.55543 16.4521 4.50484L16.6768 4.50002C19.2937 4.50849 21.5 6.73977 21.5 9.61197C21.5 12.5447 19.8247 15.2273 16.6519 17.6564C15.5792 18.4776 14.4275 19.1934 13.268 19.8012C12.8633 20.0133 12.4895 20.1953 12.1562 20.3471C12.1554 20.3474 12.1546 20.3478 12.1539 20.3481L12.0454 20.3971L11.8871 20.4652C11.6694 20.3706 11.3637 20.2283 10.9861 20.0366L10.5407 19.8048C9.40976 19.202 8.28655 18.491 7.24011 17.6739C4.14649 15.258 2.50013 12.5705 2.50015 9.6192H2.50018L2.50012 9.60931C2.48121 6.73892 4.68995 4.5 7.31816 4.5Z" fill={pathname === '/wishlistpage' ? '#66CBA6' : '#DCDFE0'} stroke={pathname === '/wishlistpage' ? '#00A86B' : '#BCC1C3'} stroke-width="3" />
                </svg>
            </Link>
            <Link path="/my-account" to={'/my-account'}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 11C14.7614 11 17 8.76142 17 6C17 3.23858 14.7614 1 12 1C9.23858 1 7 3.23858 7 6C7 8.76142 9.23858 11 12 11Z" fill={pathname === '/my-account' ? '#00A86B' : '#BCC1C3'} />
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12.0085 11C16.2534 11.0034 19.8794 13.6516 21.3274 17.3859C21.8564 18.7501 21.3717 20.3024 20.1145 21.0511C18.1035 22.2489 15.2127 23 12.0004 23C8.7881 23 5.89744 22.249 3.88637 21.0512C2.62918 20.3025 2.14445 18.7502 2.67345 17.386C4.12235 13.6493 7.752 11 12.0004 11" fill={pathname === '/my-account' ? '#00A86B' : '#BCC1C3'} />
                    <g mask="url(#mask0_917_215)">
                        <path d="M10.6976 15.7209L8 11H16L13.3024 15.7209C12.7265 16.7286 11.2735 16.7286 10.6976 15.7209Z" fill={pathname === '/my-account' ? '#66CBA6' : '#DCDFE0'} />
                    </g>
                </svg>
            </Link>
        </div>
    );
};

export default Bottomlinks;
