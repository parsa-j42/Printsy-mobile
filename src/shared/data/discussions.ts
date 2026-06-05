import type { DiscussionComment } from "../types/discussion";

// Discussion threads attached to a few models. A mix of questions (with creator replies),
// comments, and "made this" posts that act as social proof.
export const DISCUSSIONS: DiscussionComment[] = [
  {
    id: "d-1",
    modelId: "m-dragon",
    authorName: "Luna Park",
    authorSeed: "luna-park",
    kind: "question",
    text: "Would this work as a gift for a 7 year old, or are the wings too fragile?",
    likes: 12,
    createdAt: "2026-05-30T10:00:00.000Z",
    replies: [
      {
        id: "d-1-r1",
        authorName: "Theo Wright",
        authorSeed: "theo-wright",
        fromCreator: true,
        text: "Great for kids. Ask your maker for the everyday plastic version, the wings are nice and sturdy that way.",
        likes: 8,
        createdAt: "2026-05-30T12:00:00.000Z",
      },
    ],
  },
  {
    id: "d-2",
    modelId: "m-dragon",
    authorName: "Kai Morgan",
    authorSeed: "kai-morgan",
    kind: "made_this",
    text: "Printed two of these in teal for my niece. She named them both Kevin.",
    attachmentSeed: "made-dragon-kai",
    likes: 41,
    createdAt: "2026-05-26T10:00:00.000Z",
    replies: [
      {
        id: "d-2-r1",
        authorName: "Maya Chen",
        authorSeed: "maya-chen",
        fromCreator: false,
        text: "Two Kevins is the only correct number of Kevins.",
        likes: 15,
        createdAt: "2026-05-26T14:00:00.000Z",
      },
    ],
  },
  {
    id: "d-3",
    modelId: "m-dragon",
    authorName: "Nova Ellis",
    authorSeed: "nova-ellis",
    kind: "comment",
    text: "The detail on the face is lovely if you go with the high-detail printer option.",
    likes: 9,
    createdAt: "2026-05-21T10:00:00.000Z",
    replies: [],
  },
  {
    id: "d-4",
    modelId: "m-octopus",
    authorName: "Sam Park",
    authorSeed: "sam-park",
    kind: "made_this",
    text: "My desk octopus. The little legs actually curl, it is mesmerizing.",
    attachmentSeed: "made-octopus-sam",
    likes: 58,
    createdAt: "2026-05-22T10:00:00.000Z",
    replies: [
      {
        id: "d-4-r1",
        authorName: "Theo Wright",
        authorSeed: "theo-wright",
        fromCreator: true,
        text: "Looks fantastic. Thanks for sharing the color, that orange is perfect.",
        likes: 6,
        createdAt: "2026-05-22T16:00:00.000Z",
      },
    ],
  },
  {
    id: "d-5",
    modelId: "m-octopus",
    authorName: "Priya Nair",
    authorSeed: "priya-nair",
    kind: "question",
    text: "How long does this usually take to make? Hoping for a weekend gift.",
    likes: 4,
    createdAt: "2026-05-18T10:00:00.000Z",
    replies: [
      {
        id: "d-5-r1",
        authorName: "Theo Wright",
        authorSeed: "theo-wright",
        fromCreator: true,
        text: "Most makers turn it around in a day or two. Plenty of time for the weekend.",
        likes: 3,
        createdAt: "2026-05-18T13:00:00.000Z",
      },
    ],
  },
  {
    id: "d-6",
    modelId: "m-planter",
    authorName: "Ren Tanaka",
    authorSeed: "ren-tanaka",
    kind: "comment",
    text: "Tip: ask for the water-friendly plastic so it lasts longer with damp soil.",
    likes: 17,
    createdAt: "2026-05-15T10:00:00.000Z",
    replies: [],
  },
];

export function getDiscussionForModel(modelId: string): DiscussionComment[] {
  return DISCUSSIONS.filter((d) => d.modelId === modelId);
}
