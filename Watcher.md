
9. Watchers : watch() ប្រើសម្រាប់ តាមដាន ការផ្លាស់ប្ដូររបស់ Reactive Data (ref ឬ reactive) ដើម្បីធ្វើសកម្មភាពផ្សេងៗ (Side Effects) ដូចជា Call API, រក្សាទុកក្នុង localStorage, ឬ console.log។

Syntax:
watch(source, (newValue, oldValue) => {
  // Do something
});
- source: Data ដែលយើងចង់តាមដាន។
- newValue: តម្លៃថ្មី។
- oldValue: តម្លៃចាស់។

    + Deep Watcher ({ deep: true }) : ប្រើសម្រាប់តាមដានការផ្លាស់ប្ដូរ Property ខាងក្នុង Object ឬ Array ជ្រៅៗ (Nested Properties).
    ==> បើគ្មាន deep: true ការផ្លាស់ប្ដូរ Property ខាងក្នុង Object មិនត្រូវបានតាមដានដោយ Watcher នោះទេ ក្នុងករណីដែលយើង Watch Object ទាំងមូល។



<--------------------------About Array------------------------->
+Array of Objects with interface : គឺជា Array ដែលផ្ទុក Objects ច្រើន ហើយយើងប្រើ interface Student ដើម្បីកំណត់ Structure របស់ Object នីមួយៗ។
ex. :interface Employee {
    id: number,
    name: string,
    position: string,
    salary: number
}
const employees = ref<Employee[]>([
    {
        id: 1,
        name: "John",
        position: "Frontend Developer",
        salary: 500
    },
    {
        id: 2,
        name: "Dara",
        position: "Backend Developer",
        salary: 600
    }
])



+ Nested Object គឺជា Object ដែលមាន Object មួយទៀតនៅខាងក្នុង។
ex. : const employee = ref({
    name: "John",
    position: "Frontend Developer",
    contact: {
        phone: "012345678",
        email: "john@gmail.com"
    },
    address: {
        city: "Phnom Penh",
        country: "Cambodia"
    }
})
--> use Nested object for detail info

===> ចំណុចសំខាន់ដែលត្រូវចងចាំ៖
- ref<Employee[]>([]) → Array of Objects។
- ref({}) → Object។
- Object នៅខាងក្នុង Object → Nested Object។
- interface → កំណត់ Data Structure និង TypeScript Types។
- ref() → ធ្វើឱ្យ Data មាន Reactivity ក្នុង Vue។


