<script>

export default {
    // eslint-disable-next-line vue/multi-word-component-names
    name: "Contact",
}
</script>
<template>
    <main class="py-10 mx-auto contact">
        <div class="container">
            <form action="#" class="form mx-auto">
                <h3 class="text-center mb-6 text-h4 text-sm-h3">We will response you as soon as possible </h3>
                <div class="d-flex flex-column mb-2">
                    <label for="name" class="py-2">Name</label>
                    <input type="text" id="name" name="name" placeholder="Name" required />
                </div>
                <div class="d-flex flex-column py-2">
                    <label for="email" class="mb-2">Email</label>
                    <input type="email" id="email" name="email" placeholder="Email" required />
                </div>
                <div class="d-flex flex-column py-2">
                    <label for="message" class="mb-2">Message</label>
                    <textarea type="text" id="message" name="message" placeholder="Enter your message" required></textarea>
                </div>
                <button type="submit" class="mt-6 btn text-capitalize">Send to us</button>
            </form>
        </div>
    </main>
</template>
      
<style lang="scss" scoped>
.contact {
    max-width: 600px;
}

textarea {
    min-height: 140px;
}

input,
textarea {
    font-size: 1.4rem;
    padding: 10px;
    border-radius: var(--border-radius-1);
    border: 1px solid #ddd;

    &::placeholder {
        text-transform: capitalize;
    }
}
</style>