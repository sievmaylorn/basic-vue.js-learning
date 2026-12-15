+ Essentials
1. Template Syntax
1.1 Definition (និយមន័យ)
Template Syntax គឺជា Syntax របស់ Vue.js ដែលអនុញ្ញាតឱ្យយើងបង្ហាញ Data ពី JavaScript ទៅកាន់ HTML នៅក្នុង Browser។

- JavaScript = កន្លែងសរសេរ Logic និងគ្រប់គ្រង Data។
- Template = កន្លែងបង្ហាញ Data ទៅកាន់ User។
- Vue = ជួយភ្ជាប់ JavaScript និង HTML ឱ្យធ្វើការជាមួយគ្នា។

1.2 Important Syntax
Syntax	Purpose
{{ }}	: បង្ហាញ Data (Interpolation)
v-bind ឬ :	Bind HTML attributes
v-if	: បង្ហាញ Element តាមលក្ខខណ្ឌ
v-for :	Loop Data
v-on ឬ @	: Handle Events
v-model	: Two-way Data Binding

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
