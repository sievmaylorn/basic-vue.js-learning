1. Component Registration មានន័យថា ការចុះឈ្មោះ Component ដើម្បីឱ្យ Vue អាចស្គាល់ និងប្រើប្រាស់ Component នោះនៅក្នុង Application របស់យើង។
=> Vue មានវិធីសាស្ត្រចុះឈ្មោះ Component ចំនួន 2 ប្រភេទ៖
 + Global Registration : មានន័យថា យើងចុះឈ្មោះ Component នៅកម្រិត Application ដើម្បីអាចប្រើវានៅគ្រប់ Component ផ្សេងៗក្នុង App បាន។



 - Local Registration មានន័យថា Register Component តែនៅក្នុង Component មួយប៉ុណ្ណោះ។
-------------------------------------------------------------------------
2. 
- defineProps() គឺជា Macro ដែល Vue ផ្ដល់ឱ្យសម្រាប់ប្រកាស Props។





-------------------------------------------------------------------------
3. Events: Child ផ្ញើ Event ទៅ Parent ដើម្បីជូនដំណឹងថាមានសកម្មភាពអ្វីមួយកើតឡើង។
-> Events គឺសំខាន់ណាស់សម្រាប់ការបង្កើត Components ដែលអាចប្រើឡើងវិញបាន (Reusable Components) ដូចជា Button, Form, Modal, Table និង Search Component។

    3.1. 1. Emitting and Listening to Events
    - Emit: Child Component ផ្ញើ Event ចេញទៅ Parent។
    - Listen: Parent Component រង់ចាំទទួល Event ពី Child។