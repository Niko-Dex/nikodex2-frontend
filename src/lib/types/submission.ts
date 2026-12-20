export type Submission = {
    id: number;
    type: number;
    user_id: number;
    name: string;
    description: string;
    full_desc: string;
    image: string;
    is_blacklisted: boolean;
};
