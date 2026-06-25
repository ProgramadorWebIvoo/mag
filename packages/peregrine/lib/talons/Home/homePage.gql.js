import { gql } from '@apollo/client';

export const GET_SALES_WIDGET = gql`
    query GetHomeSalesWidget {
        store_time{
            datetime
        }
        homeSection {
            section1 {
                children {
                    id
                    name
                    url_key
                    url_path
                    url_suffix
                    icon
                    sale_start_date
                    sale_end_date
                    big_banner_image
                    text_color
                    children_count
                    category_background_css
                }
            }
        }
    }

`;

export const GET_HOME_SECTION = gql`
    query GetHomeSection {
        homeSections {
            mode
            category {
                id
                name
                url_key
                url_path
                url_suffix
                products(pageSize: 4, sort: {position: ASC}) {
                    total_count
                    items {
                        sku
                        name
                        url_key
                        url_suffix
                        small_image {
                            url
                        }
                        image {
                            url
                        }
                        price_range {
                            minimum_price {
                                final_price {
                                    currency
                                    value
                                }
                                regular_price {
                                    value
                                    currency
                                }
                                discount {
                                    percent_off
                                }
                            }
                        }
                    }
                }
            }
        }

    }

`;

export default {
    GetHomeSalesWidgetQuery: GET_SALES_WIDGET,
    GetHomeSectionQuery: GET_HOME_SECTION
};
