import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { fetchMyOrders } from "../../api/OrdersApi";
import { toFriendlyError } from "../../api/ApiClient";
import { formatCurrency } from "../../utils/format";
import Spinner from "../../components/Spinner";
import ErrorState from "../../components/ErrorState";
import "./Account.css";

const STATUS_LABELS = {
  pending: "Pending",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function Account() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  // `null` means the orders have not arrived yet.
  const [orders, setOrders] = useState(null);
  const [ordersError, setOrdersError] = useState(null);

  useEffect(() => {
    if (!user) return undefined;

    let active = true;

    fetchMyOrders()
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((error) => {
        if (active) setOrdersError(toFriendlyError(error).message);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const ordersLoading = user !== null && orders === null && !ordersError;

  if (loading) {
    return (
      <div className="page container page--state">
        <Spinner label="Loading your account" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page container page--state">
        <ErrorState
          title="Sign in to see your account"
          message="Your orders and profile live behind a ShopNest account."
          action={
            <Link to="/login" className="button button--primary">
              Sign in
            </Link>
          }
        />
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="page container account-page">
      <header className="page__header">
        <h1 className="page__title">Your account</h1>
        <p className="page__subtitle">
          Signed in as {user.name} · {user.email}
        </p>
      </header>

      <div className="account-grid">
        <section className="account-panel" aria-labelledby="profile-heading">
          <h2 id="profile-heading">Profile</h2>
          <dl className="account-details">
            <div>
              <dt>Name</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{user.role}</dd>
            </div>
          </dl>
          <button
            type="button"
            className="button button--outline"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </section>

        <section className="account-panel" aria-labelledby="orders-heading">
          <h2 id="orders-heading">Orders</h2>

          {ordersLoading && <Spinner label="Loading your orders" />}

          {ordersError && (
            <ErrorState message={ordersError} title="Could not load orders" />
          )}

          {!ordersLoading && !ordersError && orders?.length === 0 && (
            <p className="account-empty">
              You have not placed an order yet.{" "}
              <Link to="/products">Start shopping</Link>
            </p>
          )}

          <ul className="order-list">
            {(orders ?? []).map((order) => (
              <li key={order._id ?? order.id} className="order-card">
                <div className="order-card-head">
                  <span className="order-id">
                    Order #{String(order._id ?? order.id).slice(-6).toUpperCase()}
                  </span>
                  <span className={`order-status order-status--${order.status}`}>
                    {STATUS_LABELS[order.status] ?? order.status}
                  </span>
                </div>

                <ul className="order-items">
                  {order.items?.map((item) => (
                    <li key={`${item.product ?? item.name}`}>
                      <span>{item.name}</span>
                      <span>
                        {item.quantity} × {formatCurrency(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="order-card-foot">
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <strong>{formatCurrency(order.totalAmount)}</strong>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
