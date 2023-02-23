import MenuDAO from '../dao/MenuDAO.js';

export default class MenuController {
    static async apiGetMenuItems(req, res, next) {
        let filters = {}
        console.log("keyword: ", req.params)
        if (req.params.keyword) {
            filters.keyword = req.params.keyword;
        }
        try {
            let food = await MenuDAO.getMenu(filters);

            if (!food) {
                res.status(404).json({ error: "not found" });
                return;
            }
            res.json(food);
         } catch(e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
         }
     }

     static async apiGetSearchItems(req, res, next) {
        try {
            let item = {};
            console.log("keyword: ", req.params.keyword)
            if (req.params.keyword) {
                item.keyword = req.params.keyword;
            }
            let searchItem = await MenuDAO.getSearchItem(item);

            if (!searchItem) {
                res.status(404).json({ error: "not found" });
                return;
            }
            res.json(searchItem);
         } catch(e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
         }
     }

     static async apiGetSearchById(req, res, next) {
        try {
            let item = {};
            // console.log("id: ", req.params.id)
            if (req.params.id) {
                item.id = req.params.id;
            }
            let searchItem = await MenuDAO.getSearchID(item);

            if (!searchItem) {
                res.status(404).json({ error: "not found" });
                return;
            }
            res.json(searchItem[0]);
         } catch(e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
         }
     }

    static async apiGetMenuItemsByCategory(req, res, next) {
        try {
            ////access food category
            let category = req.params.category || {};
            let food = await MenuDAO.getMenuByCategory(category);
            if (!food) {
                res.status(404).json({error: "not found"});
                return;
            }
            res.json(food)
        } catch(e) {
            console.log(`API, ${e}`);
            res.status(500).json({ error: e });
        }
    }
    
} 