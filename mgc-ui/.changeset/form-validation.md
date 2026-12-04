---
"@mgc/ui": minor
"@mgc/ui-vue": minor
"@mgc/ui-vue2": minor
---

Проверка форм: `useForm` и `rules` (`required`, `minLength`, `maxLength`, `number`, `integer`, `min`, `max`, `pattern`, `email`, `sameAs` и свои функции). Ошибка — после ухода из поля и при отправке, исчезает сразу после исправления; при отправке фокус на первую ошибку; ошибки сервера через `setErrors`. Vue: `FieldError` с пустым слотом ничего не выводит.
