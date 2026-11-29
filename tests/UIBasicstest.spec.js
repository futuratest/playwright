const { test, expect } = require('@playwright/test') ;
test('My First test',async function({page})
    {
expect(12).toBe(12)
    }
);
test('My second test',async function({page})
    {
expect(100).toBe(101)
    }
);
test('My third test',async function({page})
    {
expect("jiji sree").toContain("jiji")
expect(true).toBeTruthy()
    }
);
test('My fourth test',async function({page})
    {
expect(false).toBeFalsy()
    }
);
test('My fifth test',async function({page})
    {
expect("jiji sree".includes("jiji")).toBeTruthy()
    }
);