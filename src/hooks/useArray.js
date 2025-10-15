import { useState } from 'react';

const useArray = (initialValue = []) => {
    const [array, setArray] = useState(initialValue);

    const add = (item) => {
        setArray(prevArray => [...prevArray, { ...item, id: Date.now() + Math.random() }]);
    };

    const removeById = (id) => {
        setArray(prevArray => prevArray.filter(item => item.id !== id));
    };

    const clear = () => {
        setArray([]);
    };

    return [array, { add, removeById, clear }];
};

export default useArray;