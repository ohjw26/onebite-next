import { useRouter } from "next/router";
import { ReactNode, useEffect, useState } from "react";
import style from "./searchable-layout.module.css";

export default function SearchableLayout({
    children,
}: {
    children: ReactNode;
}) {
    const router = useRouter();
    const [search, setSearch] = useState("");

    const q = router.query.q as string;
    
    useEffect(() => {
        setSearch(q || "");
    }, [q]); //새로고침 시 서치바에 검색어 계속 떠있게 함

    const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    };

    const onSubmit = () => {
        if (!search || q === search) return; //검색어가 없거나 기존 쿼리와 같은 검색어일 경우 페이지 이동 x
        router.push(`/search?q=${search}`);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSubmit();
        }
    }; //엔터키로 검색

    return (
        <div>
            <div className={style.searchbar_container}>
                <input 
                value={search}
                onKeyDown={onKeyDown}
                onChange={onChangeSearch}
                placeholder="검색어를 입력하세요 ..."
                />
                <button onClick={onSubmit}>검색</button>
            </div>
            {children}
        </div>
    );
}