import { useEffect, useState } from 'react';
import axios from 'axios'; // Make sure axios is installed

export default function useContent(target) {
    const [content, setContent] = useState([]);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const response = await axios.get(`/api/${target}`);
                setContent(response.data);
            } catch (error) {
                console.error('Error fetching content:', error.message);
            }
        };

        fetchContent();
    }, [target]);

    return { [target]: content };
}
