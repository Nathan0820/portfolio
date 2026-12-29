export type SnippetLanguage = "python" | "java" | "tsx" | "javascript";

export interface Snippet {
  /** Where the code lives in the project's repository */
  path: string;
  language: SnippetLanguage;
  code: string;
}

/** A real piece of each project, keyed by project id. */
export const snippets: Record<string, Snippet> = {
  leetrick: {
    path: "topics/sliding-window/lessons.js",
    language: "python",
    code: `def maximumSubarraySum(nums, k):
    count, total, best = {}, 0, 0
    for right, num in enumerate(nums):
        count[num] = count.get(num, 0) + 1
        total += num
        if right >= k:
            old = nums[right - k]
            total -= old
            count[old] -= 1
            if count[old] == 0:
                del count[old]
        if len(count) == k:
            best = max(best, total)
    return best`,
  },
  threadnest: {
    path: "backend/app/routers/posts.py",
    language: "python",
    code: `def visible_post(
    post_id: int, db: Session, user: models.User, *, lock: bool = False
) -> models.Post:
    allowed = [models.Post.author_id == user.id, readable_by(user)]
    # Operators can still open any published post, hidden or private,
    # so they can review it; drafts stay private.
    if user.is_operator:
        allowed.append(models.Post.published.is_(True))
    query = db.query(models.Post).options(selectinload(models.Post.author)).filter(
        models.Post.id == post_id, or_(*allowed)
    )
    if lock:
        query = query.with_for_update()
    post = query.first()
    if post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    return post`,
  },
  "deep-asteroids": {
    path: "asteroid.py",
    language: "python",
    code: `def split(self) -> None:
    if not self.alive():
        return
    self.kill()
    Explosion(self.position.x, self.position.y, self.radius, EXPLOSION_DURATION_SECONDS)
    if self.radius <= ASTEROID_MIN_RADIUS:
        return

    log_event("asteroid_split")
    angle = random.uniform(20, 50)
    new_radius = self.radius - ASTEROID_MIN_RADIUS
    asteroid1 = Asteroid(self.position.x, self.position.y, new_radius)
    asteroid2 = Asteroid(self.position.x, self.position.y, new_radius)
    asteroid1.velocity = self.velocity.rotate(angle) * 1.2
    asteroid2.velocity = self.velocity.rotate(-angle) * 1.2`,
  },
  bznus: {
    path: "logic/commands/EditOrderCommand.java",
    language: "java",
    code: `if (editOrderDescriptor.getQuantity().isPresent()) {
    Quantity newQuantity = editOrderDescriptor.getQuantity().get();
    if (newQuantity.isLarge()) {
        resultMessage += AddOrderCommand.MESSAGE_LARGE_QUANTITY_WARNING + "\\n";
    }
}

if (editOrderDescriptor.getDeliveryTime().isPresent()
        && !editedOrder.getDeliveryTime().isInFuture()) {
    resultMessage += AddOrderCommand.MESSAGE_PAST_TIME + "\\n";
}

if (editOrderDescriptor.getQuantity().isPresent()
        && !orderToEdit.getQuantity().equals(editOrderDescriptor.getQuantity().get())) {
    resultMessage += String.format(
        MESSAGE_QUANTITY_CHANGED_WARNING,
        editOrderDescriptor.getQuantity().get().value,
        editedOrder.getStatus(),
        index.getOneBased()
    );
}`,
  },
  "spam-message-detector": {
    path: "SpamEmailDetection.ipynb",
    language: "python",
    code: `def clean_text(text):
    # Lower all characters
    text = text.lower()
    # Remove all punctuation and special characters
    text = re.sub(r'[^a-zA-Z0-9\\s]', '', text)
    # Turn the text into a list of words
    words = text.split()
    # Remove all stop words (eg: the, is, at, etc.)
    words = [word for word in words if word not in stop_words]
    # Stem the words (eg: running -> run)
    words = [stemmer.stem(word) for word in words]
    return ' '.join(words)`,
  },
  vittv: {
    path: "src/utils/sounds.js",
    language: "javascript",
    code: `export function playPowerClick() {
  const ctx = getContext()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'square'
  osc.frequency.setValueAtTime(120, ctx.currentTime)
  osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.08)

  gain.gain.setValueAtTime(0.15, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(ctx.currentTime)
  osc.stop(ctx.currentTime + 0.1)
}`,
  },
  snapmap: {
    path: "app/(tabs)/index.tsx",
    language: "tsx",
    code: `const { data, error } = await supabase
  .from('snappies')
  .select('*')
  .eq('user_id', session.user.id)
  .order('date', { ascending: false });
if (error) {
  console.error(error);
  return;
}
setSnappies(data);

// filter snappies based on search
const filteredSnappies = search === ''
  ? snappies
  : snappies?.filter(snappy => {
    return (
      snappy.title.toLowerCase()
        .includes(search.toLowerCase())
      || snappy.description.toLowerCase()
        .includes(search.toLowerCase())
      || snappy.location.toLowerCase()
        .includes(search.toLowerCase())
    )
  });`,
  },
};
