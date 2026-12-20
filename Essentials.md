+ Essentials in Vue.js
1. Template Syntax
1.1 Definition (និយមន័យ)
Template Syntax គឺជា Syntax របស់ Vue.js ដែលអនុញ្ញាតឱ្យយើងបង្ហាញ Data ពី JavaScript ទៅកាន់ HTML នៅក្នុង Browser។

- JavaScript = កន្លែងសរសេរ Logic និងគ្រប់គ្រង Data។
- Template = កន្លែងបង្ហាញ Data ទៅកាន់ User។
- Vue = ជួយភ្ជាប់ JavaScript និង HTML ឱ្យធ្វើការជាមួយគ្នា។

1.2 Important Syntax
Syntax	Purpose
- {{ }}	: បង្ហាញ Data (Interpolation)
- v-bind ឬ :	Bind HTML attributes
- v-if	: បង្ហាញ Element តាមលក្ខខណ្ឌ
- v-for :	Loop Data
- v-on ឬ @	: Handle Events
- v-model	: v-model ធ្វើ Two-Way Data Binding (ភ្ជាប់ទិន្នន័យទាំង ២ ទិស)៖
  .UI → Script: ពេល User វាយ ឬជ្រើសរើសក្នុង Form → តម្លៃ ref ផ្លាស់ប្ដូរដោយស្វ័យប្រវត្តិ។
  .Script → UI: ពេលកែតម្លៃ ref ក្នុង <script> → តម្លៃក្នុង Form ក៏ Update តាមដែរ។

2. Reactivity Fundamentals
2.1 Definition (និយមន័យ)
Reactivity គឺជាប្រព័ន្ធដែល Vue តាមដានការផ្លាស់ប្តូរទិន្នន័យ ហើយ អាប់ដេតទិដ្ឋភាព (UI) ដោយស្វ័យប្រវត្តិ នៅពេលទិន្នន័យផ្លាស់ប្តូរ។ ឧបករណ៍សំខាន់ពីរគឺ ref() និង reactive()។ 
Vue នឹងដឹងថា Data បានផ្លាស់ប្ដូរ ហើយធ្វើការ Update ផ្នែក UI ដែលពឹងផ្អែកលើ Data នោះ។

2.2 Two Important Functions
Vue 3 មាន Functions សំខាន់ពីរសម្រាប់ Reactive Data៖
- ref() : ប្រើសម្រាប់បង្កើត Reactive Value ដូចជា String, Number, Boolean និង Objects។
ex : const count = ref(0)

- reactive() : ប្រើសម្រាប់បង្កើត Reactive Object ដូចជា User Information។
ex : const user = reactive({
  name: 'Mai',
  age: 21
}) 

==> Reactivity គឺជា Core System របស់ Vue ដែលធ្វើឱ្យ UI Update នៅពេល Data ផ្លាស់ប្ដូរ។

3. Computed Properties : computed() បង្កើត តម្លៃដែលគណនាពីតម្លៃផ្សេងទៀត ដោយស្វ័យប្រវត្តិ។ Vue cache លទ្ធផលនេះ ហើយគណនាឡើងវិញតែនៅពេល dependency របស់វាផ្លាស់ប្តូរប៉ុណ្ណោះ។

<!--  -->
4. Class and Style Binding :
<!--  -->

5. Conditional Rendering គឺជាការបង្ហាញ ឬលាក់ HTML Elements នៅលើ Browser ដោយផ្អែកលើលក្ខខណ្ឌ (Condition)។

==> In Vue.js Directive សំខាន់ៗចំនួន 3៖
- v-if ប្រើសម្រាប់បង្ហាញ Element នៅពេល Condition ជា true។
- v-else-if : ពិនិត្យ Condition បន្ទាប់ (ប្រើនៅពេលយើងមានលក្ខខណ្ឌច្រើន)
- v-else : បង្ហាញនៅពេល Condition ខាងលើទាំងអស់ជា false

  (=) Equality meaning in JS and TS :
  - = គឺប្រើសម្រាប់ដាក់តម្លៃ (Assignment)។
  - == ប្រៀបធៀបតម្លៃ ដោយអាចបម្លែង Type។
    ex. : 5 == "5"	true	Converts string to number
  - === (Strict Equality) ប្រៀបធៀបទាំងតម្លៃ និង Type ដោយមិនបម្លែង Type។
    ex. : 1 === 1	true	Same value and type

+ v-show : ប្រើសម្រាប់បង្ហាញ ឬលាក់ Element ដូច v-if ប៉ុន្តែរបៀបធ្វើការខុសគ្នា។
+ v-if VS v-show : 
- v-if	                                      - v-show
បង្កើត ឬលុប Element តាម Condition	          Element នៅតែមានក្នុង DOM
បើ false Element មិនត្រូវបាន Render	          បើ false ប្រើ display: none
សាកសមសម្រាប់លក្ខខណ្ឌដែលមិនសូវប្ដូរញឹកញាប់	      សាកសមសម្រាប់ការបង្ហាញ/លាក់ញឹកញាប់

+v-for : គឺជា Vue Directive ដែលប្រើសម្រាប់បង្ហាញទិន្នន័យច្រើនៗ (List of Data) នៅក្នុង HTML ដោយមិនចាំបាច់សរសេរ HTML ម្តងៗ។

6. List Rendering : គឺជាការបង្ហាញទិន្នន័យច្រើនៗ (List of Data) នៅលើ Browser ដោយមិនចាំបាច់សរសេរ HTML ម្តងមួយៗ។
(ប្រើវាញឹកញាប់ក្នុងការបង្ហាញ Data ពី API ទៅកាន់ UI)
 <div v-for="e in emp" :key="e.id"> ..<div/> : <!-- key គឺជា Unique Identifier ដែលជួយឱ្យ Vue សម្គាល់ថា Item មួយណាជា Item មួយណា នៅពេល Data ផ្លាស់ប្ដូរ។ -->
 - v-for : 

7. Event Handling គឺជាមេរៀនសំខាន់មួយសម្រាប់ Frontend Developer ព្រោះវាធ្វើឱ្យ Website អាចឆ្លើយតបទៅនឹងសកម្មភាពរបស់ User។
==> - Event Handling គឺជាមេរៀនសំខាន់មួយសម្រាប់ Frontend Developer ព្រោះវាធ្វើឱ្យ Website អាចឆ្លើយតបទៅនឹងសកម្មភាពរបស់ User។
- v-on ឬ Shortcut @ ដើម្បី Handle Events 

+ Method Handlers គឺជាវិធីសាស្ត្រមួយក្នុង Vue.js ដែលអនុញ្ញាតឱ្យយើងហៅ Function ដែលបានប្រកាសនៅក្នុង <script setup> នៅពេល User ធ្វើសកម្មភាពណាមួយលើ UI។

+ Event Modifiers គឺជាពាក្យបន្ថែមដែលដាក់ក្រោយ Event ដោយប្រើសញ្ញាចុច (.) ដូចជា @submit.prevent ឬ @click.stop។

វាជួយគ្រប់គ្រងឥរិយាបថរបស់ DOM Event នៅក្នុង <template> ដោយផ្ទាល់ ដើម្បីឱ្យ <script> របស់យើងស្អាត ហើយមិនចាំបាច់សរសេរ event.preventDefault() ឬ event.stopPropagation() ច្រើនដងទេ។

--> Event Modifiers គឺជា Feature របស់ Vue ដែលជួយគ្រប់គ្រង Event ដោយមិនចាំបាច់សរសេរ JavaScript Code ច្រើន។
- Modifier	     - Purpose (គោលបំណង)
 .prevent	         បញ្ឈប់ Default Browser Action
 .stop	           បញ្ឈប់ Event Propagation (for បញ្ឈប់ Event កុំឱ្យឆ្លងឡើងទៅ Parent Element (Event Bubbling))
 .once	           ដំណើរការតែម្តង
 .self	           ដំណើរការតែពេល Click លើ Element ផ្ទាល់
 .enter	           ដំណើរការពេលចុច Enter
 .capture	         Event Modifier ដែលធ្វើឱ្យ Parent ចាប់យក Event មុនពេល Event ទៅដល់ Child។
 .passive	         Event Handler នេះមិនមានបំណងបញ្ឈប់ Default Browser Behavior ទេ។ ដូច្នេះ Browser អាចបន្តសកម្មភាពរបស់វាបានដោយមិនចាំបាច់រង់ចាំ។

 8. Form Input Bindings 
 => Form Input Binding គឺជាវិធីដែល Vue.js ប្រើដើម្បីភ្ជាប់ទិន្នន័យ (Data) រវាង Input របស់អ្នកប្រើប្រាស់ និង JavaScript Variable ដោយប្រើ v-model។
 
<!-- របៀបវែង (មិនប្រើ v-model) -->
<input :value="text" @input="text = ($event.target as HTMLInputElement).value" />

<!-- របៀបខ្លីជាមួយ v-model -->
<input v-model="text" />

 - v-model	: v-model ធ្វើ Two-Way Data Binding (ភ្ជាប់ទិន្នន័យទាំង ២ ទិស)៖
  .UI → Script: ពេល User វាយ ឬជ្រើសរើសក្នុង Form → តម្លៃ ref ផ្លាស់ប្ដូរដោយស្វ័យប្រវត្តិ។
  .Script → UI: ពេលកែតម្លៃ ref ក្នុង <script> → តម្លៃក្នុង Form ក៏ Update តាមដែរ។

=> v-model Modifiers សំខាន់ៗទាំង ៣ : 
  Modifier :      តួនាទី                              ឧទាហរណ៍                   
  .lazy           Update តម្លៃពេល change              <input v-model.lazy="msg" />
                  (ចេញពីប្រអប់ ឬចុច Enter) 
                  មិនមែនរាល់ពេលវាយអក្សរនីមួយៗទេ
                  
  .number         បម្លែងតម្លៃដែល វាយចូលពី string       <input type="number" v-model.number="age" />
                  ទៅជា number ដោយស្វ័យប្រវត្តិ។   
          
  .trim            លុបដកឃ្លា (space) ខាងមុខ          <input v-model.trim="username" />
                  និងខាងក្រោយដោយស្វ័យប្រវត្តិ

  + Value Binding : ធម្មតា Checkbox ឱ្យតែ true / false ប៉ុន្តែ true-value និង false-value អនុញ្ញាតឱ្យអ្នកកំណត់តម្លៃផ្ទាល់ខ្លួនតាមចិត្តជំនួស true / false
  ex. : write without true-value and false -value
  <input type="checkbox" v-model="toggle" true-value="yes" false-value="no" />
<!-- ធីក = "yes" | មិនធីក = "no" -->

   ex. : with true-value and false-value
   <input type="checkbox" v-model="status" :true-value="1" :false-value="0" />
<!-- ធីក = 1 | មិនធីក = 0 -->

- value="abc" → តម្លៃជា String ថេរ "abc"
- :value="abc" → តម្លៃយកពី JavaScript/អថេរ (អាចជា String, Number, Boolean, ឬ Object)
----------------------------------------------------------------------------------------------

8. Watcher 
----------------------------------------------------------------------------------------------

9. Template Refs
Template Refs គឺជាវិធីសាស្ត្រដែល Vue ផ្ដល់ឱ្យយើង ដើម្បីយក Reference ទៅកាន់ HTML Element ឬ Component នៅក្នុង Template។

+ ប្រើ ref(null) (Beofre Vue 3.5)
->Vue គ្រប់គ្រង HTML ដោយខ្លួនឯង។ ប៉ុន្តែពេលខ្លះ យើងត្រូវការចូលទៅកាន់ HTML Element ដោយផ្ទាល់ ដូចជា៖
- Focus ទៅលើ Input ដោយស្វ័យប្រវត្តិ។
- Scroll ទៅកាន់ Element មួយ។
- ចូលទៅកាន់ HTML Element ដើម្បីប្រើ JavaScript methods។
- Access ទៅកាន់ Child Component។

 + Template Ref vs Normal Ref
ចំណុចនេះសំខាន់ណាស់ ព្រោះទាំងពីរប្រើ ref() ដូចគ្នា ប៉ុន្តែគោលបំណងខុសគ្នា។
-Normal Ref	               -Template Ref
គ្រប់គ្រង Data	              Access HTML Element
ប្រើសម្រាប់ Reactive State   	 ប្រើសម្រាប់ DOM Reference
ref(0)	                    ref<HTMLInputElement \| null>(null)
count.value++	              input.value?.focus()

+ Syntax : 
<input ref="usernameInput" />
onMounted(() => {
  usernameInput.value?.focus();
});

+ប្រើ useTemplateRef() ( Vue 3.5+)
import { useTemplateRef, onMounted } from 'vue'
const inputEl = useTemplateRef<HTMLInputElement>('my-input')
<input ref="my-input"/>
----------------------------------------------------------------------------------------------
+ Function Ref : គឺជាវិធីប្រើ Function នៅក្នុង ref Attribute ដើម្បីទទួលបាន Reference ទៅកាន់ DOM Element។

==> Syntax : 
<script setup lang="ts">
function getInput(el: unknown) {
  console.log(el)
}
</script>

<template>
  <input :ref="getInput" />
</template>

----------------------------------------------------------------------------------------------
10. Components Basics 
+ Component គឺជា ផ្នែកតូចមួយនៃ UI ដែលអាចបំបែកចេញពីគ្នា និងយកទៅប្រើប្រាស់ឡើងវិញបាន។
អត្ថប្រយោជន៍នៃ Components៖
1. Reusability — ប្រើ Component ដដែលបានច្រើនកន្លែង។
2. Maintainability — ងាយស្រួលកែប្រែ និងថែទាំ។
3. Readability — Code មានរបៀបរៀបរយ និងងាយយល់។
4. Scalability — ងាយស្រួលពង្រីក Project ធំៗ។


----------------------------------------------------------------------------------------------
11. LifeScycle Hooks
