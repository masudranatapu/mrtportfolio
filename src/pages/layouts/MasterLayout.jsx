import Footer from "./Footer";
import Header from "./Header";

const MasterLayout = (props) => {
    return (
        <>
            <Header />
                <main className="main">
                    {props.children}
                </main>
            <Footer />
        </>
    )
}

export default MasterLayout;