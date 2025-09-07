import SingleCart from "./singleCart";

export default function DisplayProductCart({ refresh, setRefresh, productData }) {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%' }}>
            {productData?.map((item) => (
                <SingleCart
                    key={item.productdetailsid}
                    refresh={refresh}
                    setRefresh={setRefresh}
                    item={item}
                />
            ))}
        </div>
    );
}
