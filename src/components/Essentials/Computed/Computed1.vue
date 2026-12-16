<script setup lang="ts">
    import {ref,computed} from "vue"

    const firstName = ref<string>('Sok')
    const lastName = ref<string>('Dara')
        
    const fullName = computed<string>( ()=> {
        return `${firstName.value} ${lastName.value}`
    })
    console.log(`${fullName.value}`)

    const price = ref<number>(10)
    const quantity = ref<number>(5)
    const total = computed<number>(()=> price.value * quantity.value)
    console.log(`The total is : ${total.value}`)

</script>

<template>
    <div>
        <p>{{ fullName }}</p>
    </div>
    <div>
        <p>The total is : {{ total }}</p>
    </div>
</template>