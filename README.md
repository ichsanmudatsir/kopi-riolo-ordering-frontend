# Kopi Riolo Table Ordering (Front End)

Customer web app for a coffee shop, built as a university team project in 2023. Customers scan the QR code on their table, choose from the menu and send the order from their phone.

## How it works

1. The QR code opens `/auth/<table>`, which signs the table in and stores a token.
2. The menu is loaded from the API and filtered by food, snacks and drinks.
3. Items go into a cart, where the customer changes the quantity.
4. Checkout sends the order, tells the cashier's screen through Socket.IO, and shows an invoice. Payment is at the cashier.

## Built with

React 17, React Router, Tailwind CSS, Axios, Socket.IO client, Framer Motion

## How to Run

This repository holds the customer front end only. It needs the Kopi Riolo back end, which is not included.

```bash
npm install
cp .env.example .env    # set REACT_APP_API_URL to the back end
npm start
```

Then open `/auth/1` to sign in as table 1.

| Used by the app | Purpose |
|---|---|
| `POST /api/user/auth/signin` | Sign a table in |
| `GET /api/user/item` | Menu items |
| `POST /api/user/order` | Send an order |
| Socket event `new_order` | Tell the cashier's screen |

## Team and credits

- A. Ichsan Mudatsir Lukman ([@ichsanmudatsir](https://github.com/ichsanmudatsir)): customer front end
- Fauzan Mursalin ([@zzuchairul](https://github.com/zzuchairul)): API and Socket.IO integration
- [AnnisaFg](https://github.com/AnnisaFg): early project setup

The interface started from a public React restaurant app tutorial. This copy removes unused code and images and reads the API address from an environment variable.

---

## Contact

**A. Ichsan Mudatsir Lukman**: [LinkedIn](https://www.linkedin.com/in/ichsan-mudatsir-0a2302284) · [ORCID](https://orcid.org/0009-0002-9658-6634) · [GitHub](https://github.com/ichsanmudatsir)
