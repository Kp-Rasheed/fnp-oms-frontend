import React, { useEffect, useState } from "react";
import CardList from "../Components/ProductCard";
import axios from "axios";

const PNIAbandonedOrders = () => {
  const [abandonedOrders, setAbandonedOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  // const []
  const getAllAbandonedOrders = async () => {
    try {
      const allAbandonedOrders = await axios.get(
        `${process.env.REACT_APP_API_URL}/abandoned/abandoned-checkouts?page=${currentPage}`,
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              sessionStorage.getItem("customerCareToken")
            )}`,
          },
        }
      );
      console.log(abandonedOrders);
      setAbandonedOrders(allAbandonedOrders.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllAbandonedOrders();
  }, []);

  return (
    <div>
      {abandonedOrders.length > 0 &&
        abandonedOrders.map((abandonedOrder) => {
          return <CardList abandonedOrderDetail={abandonedOrders} />;
        })}
    </div>
  );
};

export default PNIAbandonedOrders;
