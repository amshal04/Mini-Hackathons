import  {createClient} from 'https://esm.sh/@supabase/supabase-js'


const supUrl = 'https://kbukfstihgbyxpxfxwwo.supabase.co'
const supKey = 'sb_publishable_1WmJMcKIdSNDySs6qw1IEQ_xLiqmCqk'


//intialize
const supabase = createClient(supUrl,supKey)

console.log(supabase);

export default supabase;




