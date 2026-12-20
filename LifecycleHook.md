
- ពាក្យ Mount មានន័យថា៖ ការដាក់ ឬបង្ហាញ Component ទៅក្នុង DOM (Browser)។
- Initialize Data មានន័យថា ការកំណត់ ឬរៀបចំទិន្នន័យដំបូង មុនពេលយើងចាប់ផ្ដើមប្រើប្រាស់វា។

+ Lifecycle Hooks គឺជា Function ពិសេសរបស់ Vue ដែលអនុញ្ញាតឱ្យយើង សរសេរ Code ឱ្យដំណើរការដោយស្វ័យប្រវត្តិ នៅតាមដំណាក់កាលនីមួយៗនៃជីវិតរបស់ Component។

ដំណើរការនៃ Lifecycle Hooks
<script setup> →  ដំណើរការមុនគេបង្អស់ (បង្កើត ref, reactive, functions)
- onBeforeMount() →  ដំណើរការមុនពេល HTML ត្រូវបានបញ្ចូលទៅក្នុង Browser DOM (មុនពេល DOM បង្ហាញ)
- onMounted()  →  ដំណើរការក្រោយពេល Component បង្ហាញលើ DOM រួចរាល់ (ក្រោយពេល DOM បង្ហាញរួច)

- onBeforeUpdate() →  ដំណើរការមុនពេល DOM Update (ពេល Reactive Data ប្ដូរ)
- onUpdated() →  ដំណើរការក្រោយពេល DOM Update រួចរាល់

- onBeforeUnmount() → ដំណើរការមុនពេល Component ត្រូវបានដកចេញ។
- onUnmounted() → ដំណើរការក្រោយពេល Component ត្រូវបានដកចេញរួច។

==> onMounted() គឺជា Lifecycle Hook ដែលដំណើរការក្រោយ Component ត្រូវបានបង្កើត និង DOM របស់វាត្រូវបានបញ្ចូលក្នុង Browser រួចរាល់។

==> onBeforeMount() វាដំណើរការមុនពេល Vue បញ្ចូល DOM របស់ Component ទៅក្នុង Browser។

+ តើគេប្រើវាធ្វើអ្វីនៅក្នុង Project ពិតប្រាកដ?
ឧទាហរណ៍៖
- Clear Timer។
- Remove Event Listeners។
- Stop Intervals។
- Cleanup Resources។