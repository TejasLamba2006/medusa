import {
  AdminPostClaimItemsReqSchema,
  AdminPostClaimsAddItemsReqSchema,
  AdminPostClaimsDismissItemsActionReqSchema,
  AdminPostClaimsItemsActionReqSchema,
  AdminPostClaimsRequestItemsActionReqSchema,
  AdminPostClaimsRequestItemsReturnActionReqSchema,
  AdminPostClaimsRequestReturnItemsReqSchema,
} from "../validators"

const itemBodySchemas = {
  AdminPostClaimsAddItemsReqSchema,
  AdminPostClaimsRequestReturnItemsReqSchema,
  AdminPostClaimItemsReqSchema,
}

const actionSchemas = {
  AdminPostClaimsRequestItemsReturnActionReqSchema,
  AdminPostClaimsRequestItemsActionReqSchema,
  AdminPostClaimsItemsActionReqSchema,
  AdminPostClaimsDismissItemsActionReqSchema,
}

describe("claims quantity validators", () => {
  describe.each(Object.entries(itemBodySchemas))("%s", (_, schema) => {
    it.each([-1, 0])("rejects quantity %s", (quantity) => {
      const result = schema.safeParse({
        items: [{ id: "item_1", variant_id: "variant_1", quantity }],
      })

      expect(result.success).toBe(false)
    })

    it("accepts a positive quantity", () => {
      const result = schema.safeParse({
        items: [{ id: "item_1", variant_id: "variant_1", quantity: 1 }],
      })

      expect(result.success).toBe(true)
    })
  })

  describe.each(Object.entries(actionSchemas))("%s", (_, schema) => {
    it.each([-1, 0])("rejects quantity %s", (quantity) => {
      expect(schema.safeParse({ quantity }).success).toBe(false)
    })

    it("accepts a positive quantity or none", () => {
      expect(schema.safeParse({ quantity: 2 }).success).toBe(true)
      expect(schema.safeParse({}).success).toBe(true)
    })
  })
})
