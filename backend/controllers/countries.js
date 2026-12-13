import Country from '../models/Country.js';
export async function list(req,res){const filter={};if(req.query.region)filter.region=req.query.region;if(req.query.search)filter.countryName={$regex:req.query.search,$options:'i'};const rows=await Country.find({...filter,isActive:true}).sort('countryName');res.json(rows)}
export async function detail(req,res){const row=await Country.findOne({_id:req.params.id,isActive:true});if(!row)return res.status(404).json({message:'Destination not found.'});res.json(row)}
