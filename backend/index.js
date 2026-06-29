require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { HoldingsModel } = require('./model/HoldingsModel');
const { PositionsModel } = require('./model/PositionsModel');
const { OrdersModel } = require('./model/OrdersModel');

const port = process.env.PORT || 3002;
const uri = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/zerodha';
const app = express();
const dashboardBuildPath = path.join(__dirname, '..', 'dashboard', 'build');
const indexHtmlPath = path.join(dashboardBuildPath, 'index.html');
const hasBuiltFrontend = () => fs.existsSync(indexHtmlPath);

const fallbackHoldings = [
    { name: 'BHARTIARTL', qty: 2, avg: 538.05, price: 541.15, net: '+0.58%', day: '+2.99%' },
    { name: 'HDFCBANK', qty: 2, avg: 1383.4, price: 1522.35, net: '+10.04%', day: '+0.11%' },
];
const fallbackPositions = [{ product: 'CNC', name: 'EVEREADY', qty: 2, avg: 316.27, price: 312.35, net: '+0.58%', day: '-1.24%', isLoss: true }];
const fallbackOrders = [];
let isDbConnected = false;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (hasBuiltFrontend()) {
    app.use(express.static(dashboardBuildPath));
}

app.get('/health', (req, res) => {
    res.json({ status: 'ok', database: isDbConnected ? 'connected' : 'fallback' });
});

// app.get('/addHoldings', async (req, res) => {
//     const tempHoldings = [
//         { name: "BHARTIARTL", qty: 2, avg: 538.05, price: 541.15, net: "+0.58%", day: "+2.99%" },
//         { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%" },
//         { name: "HINDUNILVR", qty: 1, avg: 2335.85, price: 2417.4, net: "+3.49%", day: "+0.21%" },
//         { name: "INFY", qty: 1, avg: 1350.5, price: 1555.45, net: "+15.18%", day: "-1.60%", isLoss: true },
//         { name: "ITC", qty: 5, avg: 202.0, price: 207.9, net: "+2.92%", day: "+0.80%" },
//         { name: "KPITTECH", qty: 5, avg: 250.3, price: 266.45, net: "+6.45%", day: "+3.54%" },
//         { name: "M&M", qty: 2, avg: 809.9, price: 779.8, net: "-3.72%", day: "-0.01%", isLoss: true },
//         { name: "RELIANCE", qty: 1, avg: 2193.7, price: 2112.4, net: "-3.71%", day: "+1.44%" },
//         { name: "SBIN", qty: 4, avg: 324.35, price: 430.2, net: "+32.63%", day: "-0.34%", isLoss: true },
//         { name: "SGBMAY29", qty: 2, avg: 4727.0, price: 4719.0, net: "-0.17%", day: "+0.15%" },
//         { name: "TATAPOWER", qty: 5, avg: 104.2, price: 124.15, net: "+19.15%", day: "-0.24%", isLoss: true },
//         { name: "TCS", qty: 1, avg: 3041.7, price: 3194.8, net: "+5.03%", day: "-0.25%", isLoss: true },
//         { name: "WIPRO", qty: 4, avg: 489.3, price: 577.75, net: "+18.08%", day: "+0.32%" },
//     ];

//     try {
//         if (!isDbConnected) {
//             fallbackHoldings.push(...tempHoldings);
//             return res.send('Holdings added successfully');
//         }

//         await Promise.all(tempHoldings.map(async (holding) => {
//             const newHolding = new HoldingsModel({
//                 name: holding.name,
//                 qty: holding.qty,
//                 avg: holding.avg,
//                 price: holding.price,
//                 net: holding.net,
//                 day: holding.day,
//             });
//             await newHolding.save();
//         }));
//         res.send('Holdings added successfully');
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Failed to add holdings');
//     }
// });

// app.get('/addPositions', async(req, res) => {
//     const tempPositions = [{
//         product: "CNC",
//         name: "EVEREADY",
//         qty: 2,
//         avg: 316.27,
//         price: 312.35,
//         net: "+0.58%",
//         day: "-1.24%",
//         isLoss: true,
//       },
//       {
//         product: "CNC",
//         name: "JUBLFOOD",
//         qty: 1,
//         avg: 3124.75,
//         price: 3082.65,
//         net: "+10.04%",
//         day: "-1.35%",
//         isLoss: true,
//       },
//     ];

//     try {
//         if (!isDbConnected) {
//             fallbackPositions.push(...tempPositions);
//             return res.send('Positions added successfully');
//         }

//         await Promise.all(tempPositions.map(async (position) => {
//             const newPosition = new PositionsModel({
//                 product: position.product,
//                 name: position.name,
//                 qty: position.qty,
//                 avg: position.avg,
//                 price: position.price,
//                 net: position.net,
//                 day: position.day,
//                 isLoss: position.isLoss || false,
//             });
//             await newPosition.save();
//         }));
//         res.send('Positions added successfully');
//     } catch (err) {
//         console.error(err);
//         res.status(500).send('Failed to add positions');
//     }
// });

app.get('/allHoldings', async(req, res) =>{
    if (!isDbConnected) {
        return res.json(fallbackHoldings);
    }

    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get('/allPositions', async(req, res) =>{
    if (!isDbConnected) {
        return res.json(fallbackPositions);
    }

    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

app.get('/allOrders', async(req, res) =>{
    if (!isDbConnected) {
        return res.json(fallbackOrders);
    }

    const allOrders = await OrdersModel.find({}).sort({ _id: -1 });
    res.json(allOrders);
});

app.post('/newOrder', async(req, res)=>{
    try {
        const payload = req.body || {};
        const qty = Number(payload.qty ?? 0);
        const price = Number(payload.price ?? 0);
        const mode = (payload.mode || 'BUY').toUpperCase();
        const orderData = {
            name: payload.name,
            qty,
            price,
            percent: payload.percent ?? `${payload.percentValue ?? 0}%`,
            mode,
        };

        if (qty <= 0) {
            return res.status(400).json({ success: false, message: 'Quantity must be greater than zero' });
        }

        if (!isDbConnected) {
            fallbackOrders.push(orderData);

            const existingHolding = fallbackHoldings.find((holding) => holding.name === orderData.name);
            if (mode === 'BUY') {
                if (existingHolding) {
                    existingHolding.qty += qty;
                    existingHolding.avg = ((existingHolding.avg * existingHolding.qty) + (price * qty)) / (existingHolding.qty + qty);
                    existingHolding.price = price;
                } else {
                    fallbackHoldings.push({
                        name: orderData.name,
                        qty,
                        avg: price,
                        price,
                        net: '+0.00%',
                        day: '+0.00%',
                    });
                }
            } else if (mode === 'SELL') {
                if (!existingHolding || existingHolding.qty < qty) {
                    return res.status(400).json({ success: false, message: 'Insufficient quantity available to sell' });
                }

                existingHolding.qty -= qty;
                if (existingHolding.qty <= 0) {
                    const index = fallbackHoldings.findIndex((holding) => holding.name === orderData.name);
                    if (index >= 0) fallbackHoldings.splice(index, 1);
                }
            }

            return res.json({ success: true, message: 'Order placed successfully' });
        }

        const newOrder = new OrdersModel(orderData);
        await newOrder.save();

        const existingHolding = await HoldingsModel.findOne({ name: orderData.name });
        if (mode === 'BUY') {
            if (existingHolding) {
                const newTotalQty = Number(existingHolding.qty || 0) + qty;
                const newTotalCost = (Number(existingHolding.avg || 0) * Number(existingHolding.qty || 0)) + (price * qty);
                existingHolding.qty = newTotalQty;
                existingHolding.avg = newTotalQty ? newTotalCost / newTotalQty : 0;
                existingHolding.price = price;
                existingHolding.net = existingHolding.net || '+0.00%';
                existingHolding.day = existingHolding.day || '+0.00%';
                await existingHolding.save();
            } else {
                await HoldingsModel.create({
                    name: orderData.name,
                    qty,
                    avg: price,
                    price,
                    net: '+0.00%',
                    day: '+0.00%',
                });
            }
        } else if (mode === 'SELL') {
            if (!existingHolding || Number(existingHolding.qty || 0) < qty) {
                return res.status(400).json({ success: false, message: 'Insufficient quantity available to sell' });
            }

            const remainingQty = Number(existingHolding.qty || 0) - qty;
            if (remainingQty <= 0) {
                await HoldingsModel.deleteOne({ _id: existingHolding._id });
            } else {
                existingHolding.qty = remainingQty;
                await existingHolding.save();
            }
        }

        return res.json({ success: true, message: 'Order placed successfully' });
    } catch (err) {
        console.error('Order error:', err);
        res.status(500).json({ success: false, message: 'Failed to place order' });
    }
});



app.get('*', (req, res) => {
    if (hasBuiltFrontend()) {
        return res.sendFile(indexHtmlPath);
    }

    return res.type('html').send(`<!doctype html><html><body><h2>Frontend build not found.</h2><p>Please run the dashboard build first.</p></body></html>`);
});

mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000
})
    .then(() => {
        isDbConnected = true;
        console.log('Connected to MongoDB');
    })
    .catch(err => {
        console.error('MongoDB connection failed, continuing with fallback data:', err.message);
    })
    .finally(() => {
        app.listen(port, () => console.log(`Server running on port: ${port}`))
            .on('error', (err) => {
                if (err.code === 'EADDRINUSE') {
                    console.warn(`Port ${port} is already in use; continuing with the existing server.`);
                    return;
                }

                console.error('Server failed to start:', err);
                process.exit(1);
            });
    });

