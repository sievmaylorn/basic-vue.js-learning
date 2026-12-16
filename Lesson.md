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
- v-model	: Two-way Data Binding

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

+ Event Modifiers គឺជា Feature របស់ Vue ដែលជួយគ្រប់គ្រង Event ដោយមិនចាំបាច់សរសេរ JavaScript Code ច្រើន។
- Modifier	     - Purpose
 .prevent	         បញ្ឈប់ Default Browser Action
 .stop	           បញ្ឈប់ Event Propagation
 .once	           ដំណើរការតែម្តង
 .self	           ដំណើរការតែពេល Click លើ Element ផ្ទាល់
 .enter	           ដំណើរការពេលចុច Enter