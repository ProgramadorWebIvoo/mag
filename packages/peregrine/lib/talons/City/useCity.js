import { useQuery } from '@apollo/client';

export const useCity = props => {
    const {
        queries: { getCitiesQuery }
    } = props;

    const { data, error, loading } = useQuery(getCitiesQuery);

    let formattedCitiesData = [{ label: 'Loading Cities...', value: '' }];
    if (!loading && !error) {
        const cities = data.nearestCityList;

        // console.log("cities data: ", cities);

        formattedCitiesData = cities.map(city => ({
            // If a citiy is missing the full english name just show the abbreviation.
            // label: city.full_name_english || city.two_letter_abbreviation,
            // value: city.two_letter_abbreviation
            label: city.name,
            value: city.name
        }));      

        formattedCitiesData.sort((a, b) => (a.label < b.label ? -1 : 1));

        // console.log("formattedCitiesData : ", formattedCitiesData);
    }

    return {
        cities: formattedCitiesData,
        loading
    };
};
