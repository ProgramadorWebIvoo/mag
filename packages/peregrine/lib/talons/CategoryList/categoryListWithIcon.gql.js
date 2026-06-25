import { gql } from '@apollo/client';

// export const GET_CATEGORY_LIST = gql`
//     query GetCategoryList($id: Int!) {
//         category(id: $id) {
//             id
//             children {
//                 id
//                 name
//                 url_key
//                 url_path
//                 url_suffix
//                 children_count
//                 path
//                 image
//                 productImagePreview: products(pageSize: 1) {
//                     items {
//                         id
//                         small_image {
//                             url
//                         }
//                     }
//                 }
//             }
//         }
//     }
// `;

// export default {
//     getCategoryListQuery: GET_CATEGORY_LIST
// };

export const GET_CATEGORY_LIST_WITHICON = gql`
    query GetCategoryListWithIcon($Id: String!) {
        categoryList(filters: { ids: { in: [$Id] } }) {
            level
            id
            name

            children_count
            children {
                id
                name
                url_path
                url_suffix
                include_in_menu
                icon
                level
                children_count
            }
        }
    }
`;
export default {
    getCategoryListWithIconQuery: GET_CATEGORY_LIST_WITHICON
};
