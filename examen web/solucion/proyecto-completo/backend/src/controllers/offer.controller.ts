import type { Request, Response } from "express";
import { Offer } from "../models/index.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

export class OfferController {
  public async createOffer(req: Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body;
      const code = generateSixDigitCode();

      const exists = await Offer.findOne({ where: { code } });
      if (exists) {
        return res.status(409).json({ message: "offer code already exists" });
      }

      const offer = await Offer.create({ name, code, discountPercentage, isUsed: false });
      res.status(201).json(offer);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async getOffers(req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({ where: { isUsed: false }, order: [["id", "ASC"]] });
      res.status(200).json(offers);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}
