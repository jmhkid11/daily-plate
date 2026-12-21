export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
  const apiKey=process.env.OPENAI_API_KEY;
  if(!apiKey)return res.status(503).json({error:'AI is not configured. Set OPENAI_API_KEY in the host environment.'});
  try{
    const {image}=req.body||{};
    if(typeof image!=='string'||image.length>11_000_000||!/^data:image\/(jpeg|png|webp|gif);base64,/.test(image))return res.status(400).json({error:'Please choose a supported image under 8 MB.'});
    const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({model:'gpt-6-luna',instructions:'Estimate the visible food and serving size from this image. Return a practical rough estimate of total nutrition for the entire pictured serving. If it is not food, say so in the name and use zeros. Never imply precision; photos cannot reveal hidden ingredients, exact weights, or preparation. Return only data matching the schema.',input:[{role:'user',content:[{type:'input_text',text:'Identify this meal and estimate calories and macros for the pictured serving.'},{type:'input_image',image_url:image,detail:'high'}]}],text:{format:{type:'json_schema',name:'meal_estimate',strict:true,schema:{type:'object',properties:{name:{type:'string'},calories:{type:'integer',minimum:0},protein:{type:'integer',minimum:0},carbs:{type:'integer',minimum:0},fat:{type:'integer',minimum:0},confidence:{type:'string',enum:['low','medium','high']}},required:['name','calories','protein','carbs','fat','confidence'],additionalProperties:false}}}})});
    const data=await response.json();if(!response.ok)return res.status(502).json({error:data.error?.message||'The AI service could not analyze that image.'});
    const text=data.output?.flatMap(x=>x.content||[]).find(x=>x.type==='output_text')?.text;if(!text)return res.status(502).json({error:'The AI service returned no estimate.'});
    return res.status(200).json({estimate:JSON.parse(text)});
  }catch(err){return res.status(400).json({error:err.message||'Could not analyze photo.'})}
}
