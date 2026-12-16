<script setup lang="ts">
import {ref, reactive,watch }from 'vue'
// ref
const count = ref<number>(0)
count.value++ // in script use .value
console.log(count.value)

// Reactive 
interface User{
    name: string,
    age: number
}
const user = reactive<User>({
    name: 'Sok',
    age : 20
})
user.age++  //no need .value
console.log(user.age)

// watch() សង្កេតមើលការផ្លាស់ប្តូរ
watch(count, (newValue:number, oldValue:number)=>{
    console.log(`from ${oldValue} to ${newValue}`)
})
count.value = 10;


</script>